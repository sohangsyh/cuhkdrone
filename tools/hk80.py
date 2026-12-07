"""WGS84 lat/lon <-> Hong Kong 1980 Grid (EPSG:2326), accurate to about 1-2 m.

Uses the Lands Department's published datum shift (WGS84 = HK80 -5.5" lat, +8.8" lon) and
the HK1980 Transverse Mercator parameters on the International 1924 ellipsoid.
"""
import math

A = 6378388.0
F = 1 / 297.0
E2 = F * (2 - F)
LAT0 = math.radians(22 + 18 / 60 + 43.68 / 3600)
LON0 = math.radians(114 + 10 / 60 + 42.80 / 3600)
E0, N0, K0 = 836694.05, 819069.80, 1.0


def _meridian(phi):
    e4, e6 = E2 * E2, E2 ** 3
    return A * ((1 - E2 / 4 - 3 * e4 / 64 - 5 * e6 / 256) * phi
                - (3 * E2 / 8 + 3 * e4 / 32 + 45 * e6 / 1024) * math.sin(2 * phi)
                + (15 * e4 / 256 + 45 * e6 / 1024) * math.sin(4 * phi)
                - (35 * e6 / 3072) * math.sin(6 * phi))


M0 = _meridian(LAT0)


def wgs84_to_hk80(lat, lon):
    # WGS84 = HK80 - 5.5" (lat) and + 8.8" (lon), so invert that here.
    phi = math.radians(lat + 5.5 / 3600)
    lam = math.radians(lon - 8.8 / 3600)
    ep2 = E2 / (1 - E2)
    nu = A / math.sqrt(1 - E2 * math.sin(phi) ** 2)
    t = math.tan(phi) ** 2
    c = ep2 * math.cos(phi) ** 2
    a = math.cos(phi) * (lam - LON0)
    m = _meridian(phi)
    e = E0 + K0 * nu * (a + (1 - t + c) * a ** 3 / 6 + (5 - 18 * t + t * t + 72 * c - 58 * ep2) * a ** 5 / 120)
    n = N0 + K0 * (m - M0 + nu * math.tan(phi) * (a * a / 2 + (5 - t + 9 * c + 4 * c * c) * a ** 4 / 24
                                                   + (61 - 58 * t + t * t + 600 * c - 330 * ep2) * a ** 6 / 720))
    return e, n


def hk80_to_wgs84(e, n, iters=6):
    lat, lon = 22.3, 114.17
    for _ in range(iters):
        ee, nn = wgs84_to_hk80(lat, lon)
        lat += (n - nn) / 110760
        lon += (e - ee) / (111320 * math.cos(math.radians(lat)))
    return lat, lon


if __name__ == "__main__":
    print(wgs84_to_hk80(22.4196, 114.2068))
