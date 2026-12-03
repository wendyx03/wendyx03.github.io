
import { useEffect, useRef, useState } from 'react'
import { setOptions, importLibrary } from '@googlemaps/js-api-loader'
import { locations } from '../../data/locations'

let mapsConfigured = false

export default function TravelMap() {
  const mapRef = useRef<HTMLDivElement>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    const markers: google.maps.marker.AdvancedMarkerElement[] = []
    const listeners: google.maps.MapsEventListener[] = []

    let infoWindow: google.maps.InfoWindow | undefined

    async function initMap() {
      try {
        const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY

        if (!apiKey) {
          throw new Error('Google Maps API key is missing')
        }

        if (!mapsConfigured) {
          setOptions({
            key: apiKey,
            v: 'weekly',
          })

          mapsConfigured = true
        }

        const { Map, InfoWindow } = await importLibrary('maps')
        const { AdvancedMarkerElement } = await importLibrary('marker')

        if (cancelled || !mapRef.current) return

        const map = new Map(mapRef.current, {
          zoom: 2,
          center: {
            lat: 25.870900548426654,
            lng: 151.2065212563798,
          },
          mapId: 'DEMO_MAP',
          disableDefaultUI: true,
        })

        infoWindow = new InfoWindow()

        for (const location of locations) {
          const marker = new AdvancedMarkerElement({
            map,
            title: location.title,
            position: {
              lat: location.lat,
              lng: location.lng,
            },
          })

          markers.push(marker)

          const listener = marker.addListener('click', () => {
            const content = document.createElement('div')
            content.style.textAlign = 'center'

            const title = document.createElement('h3')
            title.textContent = location.title

            const description = document.createElement('p')
            description.textContent = location.description
            description.style.margin = '4px 0'

            const image = document.createElement('img')
            image.src = location.image
            image.alt = location.title
            image.style.width = '200px'
            image.style.height = 'auto'
            image.style.marginTop = '5px'
            image.style.borderRadius = '10px'

            content.append(title, description, image)

            infoWindow?.setContent(content)

            infoWindow?.open({
              map,
              anchor: marker,
            })
          })

          listeners.push(listener)
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Failed to load Google Maps'
          )
        }
      }
    }

    void initMap()

    return () => {
      cancelled = true

      infoWindow?.close()

      listeners.forEach(listener => listener.remove())

      markers.forEach(marker => {
        marker.map = null
      })
    }
  }, [])

  if (error) {
    return (
      <p className="mt-32 text-center text-white">
        {error}
      </p>
    )
  }

  return <div id="map" ref={mapRef} />
}
