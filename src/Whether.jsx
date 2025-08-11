import InfoCard from "./infocard";
import SearchBox from "./components/Seachbox";
import { useState, useEffect } from "react";
import ButtonComponent from "./components/button";
import "./whether.css";
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';

export default function Weather() {
    const URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "c25250926aa51b6815fe7cdddadca545";

    const [city, setCity] = useState("Delhi");
    const [weatherDetails, setDetails] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchWeather = async () => {
        setLoading(true);
        setError("");
        try {
            const res = await fetch(`${URL}?q=${city}&appid=${API_KEY}&units=metric`);
            const jsonRes = await res.json();

            if (jsonRes.cod === 200 && jsonRes.main) {
                setDetails({
                    feels: jsonRes.main.feels_like,
                    humidity: jsonRes.main.humidity,
                    temp: jsonRes.main.temp,
                    temp_max: jsonRes.main.temp_max,
                    temp_min: jsonRes.main.temp_min,
                    city: jsonRes.name
                });
            } else {
                setError("City not found. Please try again.");
                setDetails(null);
            }
        } catch (err) {
            console.error(err);
            setError("Error fetching weather data.");
            setDetails(null);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchWeather();
    }, []);

    return (
        <div className="weather-container">
            <h2 className="title">Get Your Weather Info Now!</h2>

            <form className="search-form" onSubmit={(e) => e.preventDefault()}>
                <SearchBox value={city} onChange={(e) => setCity(e.target.value)} />
                <ButtonComponent fetchWhether={fetchWeather} />
            </form>

            {loading && (
                <div style={{ textAlign: "center", marginTop: "20px" }}>
                    <CircularProgress />
                </div>
            )}

            {error && (
                <Alert variant="filled" severity="error" style={{ marginTop: "20px" ,border:"solid black 1px" }}>
                    {error}
                </Alert>
            )}

            {!loading && weatherDetails && (
                <InfoCard data={weatherDetails} />
            )}
        </div>
    );
}
