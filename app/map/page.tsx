// app/map/page.tsx
// Server part of the map page: sends the browser only what the map shows.
// The long Detailed Guide text of every country (most of data/countries.ts)
// stays on the server, so the page downloads much less.

import { countries } from "@/data/countries";
import MapClient, { type MapCountry } from "./MapClient";

export default function MapPage() {
  const mapCountries: MapCountry[] = countries.map((c) => ({
    id: c.id,
    name: c.name,
    flag: c.flag,
    lawName: c.lawName,
    authority: c.authority,
    region: c.region,
    level: c.level,
    overview: c.overview,
    topics: c.topics,
    coordinates: c.coordinates,
    color: c.color,
  }));
  return <MapClient countries={mapCountries} />;
}
