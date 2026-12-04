'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { climbingSpots, disciplines } from '@/constants/climbing'
import ClimbingIcon from './ClimbingIcon'

type Filter = 'Todos' | typeof disciplines[number]

const filters: Filter[] = ['Todos', ...disciplines]
const featuredSpots = climbingSpots.filter((spot) => spot.image)
const embedKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY?.trim()
const favoriteKeyPrefix = 'travel-app:favorite:'

function normalized(text: string) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

export default function ClimbingExplorer() {
  const [filter, setFilter] = useState<Filter>('Todos')
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState(climbingSpots[0].id)
  const [favoriteIds, setFavoriteIds] = useState(() => new Set<string>())
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [favoritesTemporary, setFavoritesTemporary] = useState(false)
  const [mapOpen, setMapOpen] = useState(false)
  const favoritesFilter = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    function syncFavorites() {
      try {
        const saved = climbingSpots.filter((spot) => localStorage.getItem(favoriteKeyPrefix + spot.id) === '1')
        setFavoriteIds(new Set(saved.map((spot) => spot.id)))
      } catch {
        setFavoritesTemporary(true)
      }
    }

    function handleStorage(event: StorageEvent) {
      if (event.key === null || event.key.startsWith(favoriteKeyPrefix)) syncFavorites()
    }

    syncFavorites()
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const searchText = normalized(search.trim())
  const visibleSpots = climbingSpots.filter((spot) =>
    (filter === 'Todos' || spot.discipline === filter) &&
    (!favoritesOnly || favoriteIds.has(spot.id)) &&
    normalized(`${spot.name} ${spot.location}`).includes(searchText)
  )
  const selected = visibleSpots.find((spot) => spot.id === selectedId) ?? visibleSpots[0]
  const isFavorite = selected ? favoriteIds.has(selected.id) : false
  const query = selected ? encodeURIComponent(selected.mapQuery) : ''
  const embedUrl = embedKey
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(embedKey)}&q=${query}&zoom=14&language=pt-BR&region=BR`
    : `https://www.google.com/maps?q=${query}&z=14&hl=pt-BR&output=embed`

  function clearFilters() {
    setSearch('')
    setFilter('Todos')
    setFavoritesOnly(false)
  }

  function toggleFavorite(spotId: string) {
    try {
      const key = favoriteKeyPrefix + spotId
      if (isFavorite) localStorage.removeItem(key)
      else localStorage.setItem(key, '1')
    } catch {
      setFavoritesTemporary(true)
    }

    setFavoriteIds((current) => {
      const next = new Set(current)
      if (isFavorite) next.delete(spotId)
      else next.add(spotId)
      return next
    })

    if (isFavorite && favoritesOnly && visibleSpots.length === 1) {
      favoritesFilter.current?.focus()
    }
  }

  return (
    <>
      <section className="section explorer-section" id="mapa" aria-labelledby="map-title">
        <div className="site-shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><ClimbingIcon name="compass" /> Guia de picos</p>
              <h2 id="map-title">Encontre seu próximo pico.</h2>
            </div>
            <p>Veja o que fazer, como é a trilha e o nível de cada pico. Salve seus favoritos e abra o mapa quando quiser.</p>
          </div>

          <div className="explorer">
            <div className="explorer-sidebar">
              <div className="explorer-tools">
                <div className="explorer-list-heading">
                  <h3>Pontos de escalada</h3>
                  <span className="result-count" aria-live="polite">
                    {visibleSpots.length} {visibleSpots.length === 1 ? 'local' : 'locais'}
                  </span>
                </div>
                <label className="search-field">
                  <ClimbingIcon name="search" width="18" height="18" />
                  <span className="sr-only">Buscar destino, cidade ou estado</span>
                  <input type="search" placeholder="Buscar destino ou cidade" value={search} onChange={(event) => setSearch(event.target.value)} />
                </label>
                <div className="filters" role="group" aria-label="Filtrar por modalidade">
                  {filters.map((option) => (
                    <button type="button" key={option} aria-pressed={filter === option} onClick={() => setFilter(option)}>{option}</button>
                  ))}
                </div>
                <div className="favorites-tools">
                  <button type="button" className="favorite-filter" aria-pressed={favoritesOnly} ref={favoritesFilter} onClick={() => setFavoritesOnly(!favoritesOnly)}>
                    <ClimbingIcon name="heart" width="16" height="16" /> Só favoritos
                  </button>
                  <p aria-live="polite">{favoritesTemporary ? 'Favoritos disponíveis até recarregar a página.' : 'Salvos neste navegador.'}</p>
                </div>
              </div>
              {visibleSpots.length > 0 ? (
                <ul className="spot-list">
                  {visibleSpots.map((spot) => (
                    <li key={spot.id}>
                      <button type="button" className="spot-option" aria-pressed={selected?.id === spot.id} onClick={() => setSelectedId(spot.id)}>
                        <span className="spot-icon"><ClimbingIcon name="pin" width="19" height="19" /></span>
                        <span className="spot-label"><strong>{spot.name}</strong><small>{spot.location}</small></span>
                        {favoriteIds.has(spot.id) ? (
                          <span className="spot-favorite">
                            <ClimbingIcon name="heart" width="16" height="16" />
                            <span className="sr-only">Favorito</span>
                          </span>
                        ) : <ClimbingIcon name="chevron" width="15" height="15" />}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="no-results">
                  <p>{favoritesOnly && favoriteIds.size === 0 ? 'Você ainda não tem picos favoritos.' : 'Nenhum pico corresponde aos filtros.'}</p>
                  <button type="button" onClick={clearFilters}>Ver todos os picos</button>
                </div>
              )}
            </div>
            <div className="map-panel">
              {selected ? (
                <>
                  <div className="map-details">
                    <div className="map-detail-heading">
                      <div className="map-description">
                        <div className="spot-meta">
                          <span className="spot-type">{selected.discipline}</span>
                          <span><ClimbingIcon name="pin" width="15" height="15" /> {selected.location}</span>
                        </div>
                        <h3 aria-live="polite">{selected.name}</h3>
                        <p>{selected.description}</p>
                      </div>
                      <button type="button" className="favorite-action" data-saved={isFavorite} onClick={() => toggleFavorite(selected.id)}>
                        <ClimbingIcon name="heart" width="19" height="19" />
                        {isFavorite ? 'Remover dos favoritos' : 'Favoritar'}
                      </button>
                    </div>
                    <dl className="spot-guide">
                      <div>
                        <dt><ClimbingIcon name="mountain" width="18" height="18" /> O que fazer</dt>
                        <dd>{selected.activities}</dd>
                      </div>
                      <div>
                        <dt><ClimbingIcon name="compass" width="18" height="18" /> Como é a trilha</dt>
                        <dd>{selected.trail}</dd>
                      </div>
                      <div>
                        <dt><ClimbingIcon name="layers" width="18" height="18" /> Nível de escalada</dt>
                        <dd><strong>{selected.level.label}</strong>{selected.level.guidance}</dd>
                      </div>
                    </dl>
                    <div className="map-actions">
                      <button type="button" className="map-link map-toggle" aria-expanded={mapOpen} aria-controls="spot-map" onClick={() => setMapOpen(!mapOpen)}>
                        <ClimbingIcon name="map" width="17" height="17" /> {mapOpen ? 'Ocultar mapa' : 'Mostrar mapa'}
                      </button>
                      <a href={`https://www.google.com/maps/search/?api=1&query=${query}`} target="_blank" rel="noopener noreferrer" className="map-link">
                        Google Maps <ClimbingIcon name="external" width="16" height="16" />
                      </a>
                      <a href={`https://www.google.com/maps/dir/?api=1&destination=${query}`} target="_blank" rel="noopener noreferrer" className="map-link">
                        Como chegar <ClimbingIcon name="arrow" width="16" height="16" />
                      </a>
                    </div>
                  </div>
                  <div className="map-viewport" id="spot-map" hidden={!mapOpen}>
                    {mapOpen && <iframe
                      key={selected.id}
                      title={`Google Maps — ${selected.name}`}
                      src={embedUrl}
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />}
                  </div>
                </>
              ) : (
                <div className="map-empty">
                  <ClimbingIcon name="map" width="32" height="32" />
                  <p>Ajuste a busca ou os filtros para ver os detalhes de um pico.</p>
                </div>
              )}
            </div>
          </div>
          <p className="map-note"><ClimbingIcon name="pin" width="15" height="15" /> O mapa indica a região de escalada. Confira o ponto de partida e o acesso ao setor no croqui (o guia das vias).</p>
        </div>
      </section>

      <section className="section destinations-section" id="destinos" aria-labelledby="destinations-title">
        <div className="site-shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><ClimbingIcon name="mountain" /> Destinos em destaque</p>
              <h2 id="destinations-title">Três jeitos de ir pra rocha.</h2>
            </div>
            <a className="text-link" href="#mapa" onClick={clearFilters}>Explorar todos os picos <ClimbingIcon name="arrow" width="18" height="18" /></a>
          </div>
          <div className="destination-grid">
            {featuredSpots.map((spot) => spot.image && (
              <article className="destination-card" key={spot.id}>
                <div className="destination-image">
                  <Image src={spot.image.src} alt={spot.image.alt} fill unoptimized />
                  <span className="destination-tag">{spot.discipline}</span>
                </div>
                <div className="destination-body">
                  <p className="destination-location"><ClimbingIcon name="pin" width="15" height="15" /> {spot.location}</p>
                  <h3>{spot.name}</h3>
                  <p>{spot.description}</p>
                  <a className="text-link" href="#mapa" aria-label={`Ver detalhes de ${spot.name}`} onClick={() => {
                    clearFilters()
                    setSelectedId(spot.id)
                  }}>Ver detalhes <ClimbingIcon name="arrow" width="16" height="16" /></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
