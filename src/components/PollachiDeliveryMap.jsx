import React, { useState } from 'react';
import {
  Navigation,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
} from 'lucide-react';
import {
  POLLACHI_CENTER,
  POLLACHI_TOWN_RADIUS_KM,
  evaluatePollachiDelivery,
  buildGoogleMapsEmbedUrl,
  buildGoogleMapsPinUrl,
} from '../utils/pollachiDelivery';

const PollachiDeliveryMap = ({ customerForm, setCustomerForm, compact = false }) => {
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState('');

  const selectedLocation = customerForm.location;
  const activeLat = selectedLocation?.lat ?? POLLACHI_CENTER.lat;
  const activeLng = selectedLocation?.lng ?? POLLACHI_CENTER.lng;
  const isOutOfZone = selectedLocation?.withinTownLimit === false;

  const handleUseCurrentGps = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGeoError('GPS location is not supported in this browser.');
      return;
    }

    setLocating(true);
    setGeoError('');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = Number(position.coords.latitude.toFixed(5));
        const lng = Number(position.coords.longitude.toFixed(5));
        const { distanceKm, withinTownLimit } = evaluatePollachiDelivery(lat, lng);

        setCustomerForm((prev) => ({
          ...prev,
          address: prev.address?.trim()
            ? prev.address
            : withinTownLimit
              ? `Pollachi Town Limit (GPS: ${lat}, ${lng})`
              : prev.address,
          location: {
            areaId: 'gps',
            areaLabel: withinTownLimit ? 'GPS Pin • Pollachi Town' : 'GPS Pin • Outside Limit',
            lat,
            lng,
            distanceKm,
            withinTownLimit,
          },
        }));
        setLocating(false);
      },
      () => {
        setLocating(false);
        setGeoError('Unable to access GPS. Allow location permission to pin your spot.');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  return (
    <div
      style={{
        width: '100%',
        boxSizing: 'border-box',
        backgroundColor: compact ? 'rgba(4, 18, 10, 0.72)' : 'rgba(4, 18, 10, 0.68)',
        borderRadius: compact ? '18px' : '14px',
        padding: '14px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '11.5px',
          fontWeight: '700',
          color: isOutOfZone ? '#fca5a5' : '#FFFFFF',
        }}
      >
        {isOutOfZone ? (
          <>
            <AlertTriangle size={14} />
            Outside {POLLACHI_TOWN_RADIUS_KM} km Town Limit ({selectedLocation.distanceKm} km)
          </>
        ) : (
          <>
            <CheckCircle2 size={14} />
            FREE DELIVERY • {POLLACHI_TOWN_RADIUS_KM} km Town Limit
          </>
        )}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
        }}
      >
        <button
          type="button"
          onClick={handleUseCurrentGps}
          disabled={locating}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            background: 'none',
            border: 'none',
            padding: 0,
            color: 'var(--color-saffron-gold)',
            fontSize: '12px',
            fontWeight: '600',
            cursor: locating ? 'wait' : 'pointer',
          }}
        >
          <Navigation size={13} />
          {locating ? 'Locating GPS...' : 'Use Current GPS Location'}
        </button>

        <a
          href={buildGoogleMapsPinUrl(activeLat, activeLng)}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            fontSize: '12px',
            fontWeight: '600',
            color: '#FFFFFF',
            textDecoration: 'none',
          }}
        >
          Open Maps <ExternalLink size={12} />
        </a>
      </div>

      {geoError && (
        <div style={{ fontSize: '11.5px', color: '#fca5a5', lineHeight: 1.4 }}>
          {geoError}
        </div>
      )}

      {isOutOfZone && (
        <div
          style={{
            padding: '8px 10px',
            borderRadius: '10px',
            backgroundColor: 'rgba(191, 40, 6, 0.32)',
            color: '#FFF',
            fontSize: '11.5px',
            lineHeight: 1.45,
          }}
        >
          Free delivery is strictly within Pollachi town limits ({POLLACHI_TOWN_RADIUS_KM} km).
        </div>
      )}

      <div
        style={{
          position: 'relative',
          width: '100%',
          borderRadius: compact ? '14px' : '12px',
          overflow: 'hidden',
          height: compact ? '160px' : '180px',
          backgroundColor: '#04120A',
        }}
      >
        <iframe
          title="Pollachi Delivery Area Map"
          src={buildGoogleMapsEmbedUrl(activeLat, activeLng)}
          style={{
            position: 'absolute',
            inset: 0,
            border: 0,
            display: 'block',
            width: '100%',
            height: '100%',
          }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
};

export default PollachiDeliveryMap;
