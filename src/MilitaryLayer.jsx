import { useEffect, useState, useRef } from "react";
import { GeoJSON, useMap } from "react-leaflet";
import axios from "axios";
import osmtogeojson from "osmtogeojson";
import StyleControls from "./StyleControls";
import "./MilitaryLayer.css";

const MILITARY_TYPES = ["barracks", "naval_base", "airfield", "training_area", "range", "office", "danger_area", "shelter", "bunker"];

const MILITARY_LABELS = {
    barracks: "Koszary", naval_base: "Baza morska", airfield: "Lotnisko",
    training_area: "Obszar szkoleniowy", range: "Strzelnica", office: "Biuro",
    danger_area: "Obszar niebezpieczny", shelter: "Schron", bunker: "Bunkier",
    all: "Wszystkie warstwy"
};

export default function MilitaryOSMLayer() {
    const [militaryType, setMilitaryType] = useState("barracks");
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [styleSettings, setStyleSettings] = useState({ color: "#ff0000", weight: 6, opacity: 0.45 });

    const layerRef = useRef(null);
    const map = useMap();

    const fetchData = async (type) => {
        setLoading(true);
        setData(null);

        let typeFilter = type === 'all' 
            ? MILITARY_TYPES.map(t => `way["military"="${t}"](area.a); relation["military"="${t}"](area.a);`).join("")
            : `way["military"="${type}"](area.a); relation["military"="${type}"](area.a);`;

        const query = `[out:json][timeout:90]; area["ISO3166-1"="PL"]->.a; (${typeFilter}); out geom;`;
        const requestUrl = "https://overpass.kumi.systems/api/interpreter?data=" + encodeURIComponent(query);

        try {
            const res = await axios.get(requestUrl);
            const geojson = osmtogeojson(res.data);
            setData(geojson);
        } catch (e) {
            console.error("Błąd Overpass:", e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchData(militaryType); }, [militaryType]);

    useEffect(() => {
        if (data && layerRef.current) {
            const bounds = layerRef.current.getBounds();
            if (bounds.isValid()) map.fitBounds(bounds, { animate: true });
        }
    }, [data, map]);

    return (
        <>
            {loading && <div className="loader-overlay">Ładowanie: {MILITARY_LABELS[militaryType]}</div>}

            <div className="top-panel">
                <div className="panel-title">Typ obiektu wojskowego:</div>
                {MILITARY_TYPES.map((type) => (
                    <button
                        key={type}
                        className={`nav-button ${militaryType === type ? "active" : ""}`}
                        onClick={() => setMilitaryType(type)}
                    >
                        {MILITARY_LABELS[type]}
                    </button>
                ))}
                <button 
                    className={`nav-button btn-all ${militaryType === 'all' ? "active" : ""}`}
                    onClick={() => setMilitaryType('all')}
                >
                    Pokaż wszystkie warstwy naraz
                </button>
            </div>

<div className="military-legend">
    <h4>Legenda</h4>
    <p>
        <span className="label">Typ:</span>
        <span className="value">{MILITARY_LABELS[militaryType]}</span>
    </p>
    <p>
        <span className="label">Liczba obiektów:</span>
        <span className="value">{data ? data.features.length : 0}</span>
    </p>
</div>

            <StyleControls settings={styleSettings} setSettings={setStyleSettings} />

            {data && (
                <GeoJSON
                    key={`${militaryType}-${JSON.stringify(styleSettings)}`}
                    data={data}
                    ref={layerRef}
                    style={() => ({
                        color: styleSettings.color,
                        weight: parseInt(styleSettings.weight),
                        fillColor: styleSettings.color,
                        fillOpacity: parseFloat(styleSettings.opacity),
                    })}
                />
            )}
        </>
    );
}