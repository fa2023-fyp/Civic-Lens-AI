import { useEffect, useRef, useState, useMemo } from 'react';
import { DemoDataBadge } from '../../components/marketing/DemoDataBadge.jsx';
import { InlineAlert } from '../../components/ui/InlineAlert/InlineAlert.jsx';
import { Icon } from '../../components/ui/Icon/Icon.jsx';
import './AdminMapPage.css';

export default function AdminMapPage() {
  const containerRef = useRef(null);
  const [status, setStatus] = useState('loading');
  const [layer, setLayer] = useState('markers');
  const [filtersOpen, setFiltersOpen] = useState(true);
  const [points] = useState(() => Array.from({ length: 5000 }, (_, i) => ({
    id: i + 1,
    lat: 31.5 + (Math.random() - 0.5) * 0.2,
    lng: 74.35 + (Math.random() - 0.5) * 0.2,
    category: 'Sewerage',
    urgency: 'High',
    status: 'Submitted',
    department: 'Sewerage',
  })));

  const hotspots = useMemo(() => [
    { id: 1, lat: 31.52, lng: 74.36, count: 245 },
    { id: 2, lat: 31.50, lng: 74.34, count: 189 },
    { id: 3, lat: 31.54, lng: 74.38, count: 156 },
    { id: 4, lat: 31.48, lng: 74.32, count: 134 },
    { id: 5, lat: 31.56, lng: 74.40, count: 98 },
  ], []);

  const stats = useMemo(() => ({
    total: points.length,
    verified: Math.round(points.length * 0.72),
    pending: Math.round(points.length * 0.18),
    overdue: Math.round(points.length * 0.06),
  }), [points.length]);

  useEffect(() => {
    let map;
    let heatLayer;
    let markerClusterGroup;
    let tileLayer;

    (async () => {
      try {
        const L = await import('leaflet');
        await import('leaflet.markercluster');
        await import('leaflet.heat');

        if (!containerRef.current) return;

        map = L.map(containerRef.current, {
          center: [31.52, 74.36],
          zoom: 12,
          zoomControl: true,
        });

        tileLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '&copy; OpenStreetMap contributors',
        }).addTo(map);

        tileLayer.on('tileerror', () => setStatus('down'));

        const createClusterIcon = (cluster) => {
          const count = cluster.getChildCount();
          const size = count < 10 ? 32 : count < 100 ? 40 : 48;
          return L.divIcon({
            className: 'admin-map__cluster-icon',
            html: `<span>${count}</span>`,
            iconSize: [size, size],
            iconAnchor: [size / 2, size / 2],
          });
        };

        markerClusterGroup = L.markerClusterGroup({
          iconCreateFunction: createClusterIcon,
          spiderfyOnMaxZoom: false,
          showCoverageOnHover: false,
          zoomToBoundsOnClick: true,
        });

        points.forEach((p) => {
          const marker = L.circleMarker([p.lat, p.lng], {
            radius: 6,
            fillColor: '#047857',
            color: '#FFFFFF',
            weight: 1.5,
            opacity: 1,
            fillOpacity: 0.8,
          }).bindPopup(`#${p.id} - ${p.category}`);
          markerClusterGroup.addLayer(marker);
        });

        map.addLayer(markerClusterGroup);

        heatLayer = (await import('leaflet.heat')).heatLayer(
          points.map((p) => [p.lat, p.lng, 0.5]),
          { radius: 20, blur: 15, maxZoom: 17, gradient: { 0.4: '#047857', 0.7: '#10B981', 1: '#FFFFFF' } }
        );

        if (layer === 'heat') {
          map.addLayer(heatLayer);
        }

        setStatus('ready');

        const updateLayers = () => {
          if (!map) return;
          if (layer === 'heat') {
            map.removeLayer(markerClusterGroup);
            map.addLayer(heatLayer);
          } else {
            map.removeLayer(heatLayer);
            map.addLayer(markerClusterGroup);
          }
        };

        mapRef.current = { map, markerClusterGroup, heatLayer, updateLayers };
      } catch (e) {
        setStatus('down');
      }
    })();

    return () => { if (map) map.remove(); };
  }, [points]);

  const mapRef = useRef(null);

  useEffect(() => {
    if (mapRef.current?.updateLayers) {
      mapRef.current.updateLayers();
    }
  }, [layer]);

  if (status === 'loading') {
    return (
      <div className="admin-map">
        <header className="admin-map__header">
          <div className="admin-map__title">
            <h1>Admin map <DemoDataBadge>Demo data</DemoDataBadge></h1>
          </div>
        </header>
        <div className="admin-map__layout">
          <aside className="admin-map__sidebar">
            <div className="admin-map__panel admin-map__panel--floating">
              <div className="admin-map__panel-header">
                <h2 className="admin-map__panel-title">Filters</h2>
                <button
                  type="button"
                  className="admin-map__panel-toggle"
                  onClick={() => setFiltersOpen((v) => !v)}
                  aria-expanded={filtersOpen}
                  aria-label={filtersOpen ? 'Collapse filters' : 'Expand filters'}
                >
                  <Icon name={filtersOpen ? 'chevron-up' : 'chevron-down'} size={16} />
                </button>
              </div>
              {filtersOpen && (
                <div className="admin-map__filters">
                  <div className="admin-map__filter-group">
                    <span className="admin-map__filter-label">Category</span>
                    <span>All categories</span>
                  </div>
                  <div className="admin-map__filter-group">
                    <span className="admin-map__filter-label">Urgency</span>
                    <span>All levels</span>
                  </div>
                  <div className="admin-map__filter-group">
                    <span className="admin-map__filter-label">Status</span>
                    <span>All statuses</span>
                  </div>
                  <div className="admin-map__filter-group">
                    <span className="admin-map__filter-label">Department</span>
                    <span>All departments</span>
                  </div>
                </div>
              )}
              <div className="admin-map__legend">
                <span className="admin-map__legend-title">Legend</span>
                <div className="admin-map__legend-items">
                  <span className="admin-map__legend-item">
                    <span className="admin-map__legend-swatch" style={{ background: '#047857' }} />
                    <span>Sewerage</span>
                  </span>
                  <span className="admin-map__legend-item">
                    <span className="admin-map__legend-swatch" style={{ background: '#10B981' }} />
                    <span>Roads</span>
                  </span>
                  <span className="admin-map__legend-item">
                    <span className="admin-map__legend-swatch" style={{ background: '#6EE7B7' }} />
                    <span>Waste</span>
                  </span>
                  <span className="admin-map__legend-item">
                    <span className="admin-map__legend-swatch" style={{ background: '#A7F3D0' }} />
                    <span>Water</span>
                  </span>
                </div>
              </div>
            </div>
          </aside>
          <div className="admin-map__map-wrapper">
            <div className="admin-map__canvas skeleton-map" style={{ blockSize: 600 }} />
          </div>
        </div>
      </div>
    );
  }

  if (status === 'down') {
    return (
      <div className="admin-map">
        <header className="admin-map__header">
          <div className="admin-map__title">
            <h1>Admin map <DemoDataBadge>Demo data</DemoDataBadge></h1>
          </div>
        </header>
        <InlineAlert tone="warning" title="Map unavailable">
          <p>Unable to load map tiles. Showing tabular fallback with first 50 points.</p>
        </InlineAlert>
        <div className="admin-map__fallback">
          <table className="charts-table">
            <thead><tr><th>ID</th><th>Lat</th><th>Lng</th><th>Category</th><th>Urgency</th><th>Status</th></tr></thead>
            <tbody>{points.slice(0, 50).map((p) => <tr key={p.id}><td>{p.id}</td><td>{p.lat.toFixed(4)}</td><td>{p.lng.toFixed(4)}</td><td>{p.category}</td><td>{p.urgency}</td><td>{p.status}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-map">
      <header className="admin-map__header">
        <div className="admin-map__title">
          <h1>Admin map <DemoDataBadge>Demo data</DemoDataBadge></h1>
        </div>
        <div className="admin-map__controls">
          <div className="admin-map__layer-switcher" role="radiogroup" aria-label="Map layer">
            <button
              type="button"
              className={`admin-map__layer-btn ${layer === 'markers' ? 'is-active' : ''}`}
              role="radio"
              aria-checked={layer === 'markers'}
              onClick={() => setLayer('markers')}
            >
              Markers
            </button>
            <button
              type="button"
              className={`admin-map__layer-btn ${layer === 'heat' ? 'is-active' : ''}`}
              role="radio"
              aria-checked={layer === 'heat'}
              onClick={() => setLayer('heat')}
            >
              Heatmap
            </button>
          </div>
        </div>
      </header>
      <div className="admin-map__layout">
        <aside className="admin-map__sidebar">
          <div className="admin-map__panel admin-map__panel--floating">
            <div className="admin-map__panel-header">
              <h2 className="admin-map__panel-title">Filters</h2>
              <button
                type="button"
                className="admin-map__panel-toggle"
                onClick={() => setFiltersOpen((v) => !v)}
                aria-expanded={filtersOpen}
                aria-label={filtersOpen ? 'Collapse filters' : 'Expand filters'}
              >
                <Icon name={filtersOpen ? 'chevron-up' : 'chevron-down'} size={16} />
              </button>
            </div>
            {filtersOpen && (
              <div className="admin-map__filters">
                <div className="admin-map__filter-group">
                  <span className="admin-map__filter-label">Category</span>
                  <span>All categories</span>
                </div>
                <div className="admin-map__filter-group">
                  <span className="admin-map__filter-label">Urgency</span>
                  <span>All levels</span>
                </div>
                <div className="admin-map__filter-group">
                  <span className="admin-map__filter-label">Status</span>
                  <span>All statuses</span>
                </div>
                <div className="admin-map__filter-group">
                  <span className="admin-map__filter-label">Department</span>
                  <span>All departments</span>
                </div>
              </div>
            )}
            <div className="admin-map__legend">
              <span className="admin-map__legend-title">Legend</span>
              <div className="admin-map__legend-items">
                <span className="admin-map__legend-item">
                  <span className="admin-map__legend-swatch" style={{ background: '#047857' }} />
                  <span>Sewerage</span>
                </span>
                <span className="admin-map__legend-item">
                  <span className="admin-map__legend-swatch" style={{ background: '#10B981' }} />
                  <span>Roads</span>
                </span>
                <span className="admin-map__legend-item">
                  <span className="admin-map__legend-swatch" style={{ background: '#6EE7B7' }} />
                  <span>Waste</span>
                </span>
                <span className="admin-map__legend-item">
                  <span className="admin-map__legend-swatch" style={{ background: '#A7F3D0' }} />
                  <span>Water</span>
                </span>
              </div>
            </div>
          </div>
        </aside>
        <div className="admin-map__map-wrapper">
          <div ref={containerRef} className="admin-map__canvas" />
          <aside className="admin-map__panel admin-map__panel--floating" style={{ insetInlineStart: 'auto', insetInlineEnd: '1.5rem' }}>
            <div className="admin-map__panel-header">
              <h2 className="admin-map__panel-title">Hotspots</h2>
              <button
                type="button"
                className="admin-map__panel-toggle"
                aria-label="Collapse hotspots"
              >
                <Icon name="chevron-up" size={16} />
              </button>
            </div>
            <div className="admin-map__hotspots">
              {hotspots.map((h) => (
                <div key={h.id} className="admin-map__hotspot-item">
                  <span className="admin-map__hotspot-key">ID</span>
                  <span className="admin-map__hotspot-value">{h.id}</span>
                  <span className="admin-map__hotspot-key">Lat</span>
                  <span className="admin-map__hotspot-value">{h.lat.toFixed(4)}</span>
                  <span className="admin-map__hotspot-key">Lng</span>
                  <span className="admin-map__hotspot-value">{h.lng.toFixed(4)}</span>
                  <span className="admin-map__hotspot-key">Count</span>
                  <span className="admin-map__hotspot-value">{h.count}</span>
                </div>
              ))}
            </div>
          </aside>
          <aside className="admin-map__panel admin-map__panel--floating" style={{ insetInlineStart: 'auto', insetInlineEnd: '1.5rem', insetBlockStart: 'auto', insetBlockEnd: '1.5rem' }}>
            <div className="admin-map__panel-header">
              <h2 className="admin-map__panel-title">Area statistics</h2>
              <button
                type="button"
                className="admin-map__panel-toggle"
                aria-label="Collapse statistics"
              >
                <Icon name="chevron-up" size={16} />
              </button>
            </div>
            <div className="admin-map__stats">
              <div className="admin-map__stat">
                <span className="admin-map__stat-label">Total</span>
                <span className="admin-map__stat-value">{stats.total.toLocaleString()}</span>
              </div>
              <div className="admin-map__stat">
                <span className="admin-map__stat-label">Verified</span>
                <span className="admin-map__stat-value">{stats.verified.toLocaleString()}</span>
              </div>
              <div className="admin-map__stat">
                <span className="admin-map__stat-label">Pending</span>
                <span className="admin-map__stat-value">{stats.pending.toLocaleString()}</span>
              </div>
              <div className="admin-map__stat">
                <span className="admin-map__stat-label">Overdue</span>
                <span className="admin-map__stat-value">{stats.overdue.toLocaleString()}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
