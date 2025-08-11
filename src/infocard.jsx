import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import CardMedia from '@mui/material/CardMedia';

export default function InfoCard({ data }) {
    const DEFAULT_URL = "https://images.unsplash.com/photo-1753826188215-6076831cab97?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0";
    const CLOUD_URL = "https://images.unsplash.com/photo-1601370552761-d129028bd833?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0";
    const HOT_URL = "https://images.unsplash.com/photo-1503803548695-c2a7b4a5b875?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0";

    // Decide which image to use
    let imageUrl = DEFAULT_URL;
   
   if (data.humidity > 70) {
        imageUrl = CLOUD_URL;
    } else if (data.temp > 30) {
        imageUrl = HOT_URL;
    } 
 
    return (
        <div style={{
             width: "100%",
            height: "50vh",
       
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "#fff",
            textShadow: "0 2px 6px rgba(0,0,0,0.5)"
        }}> <Card sx={{ maxWidth: 345 }}>
            <CardMedia
                component="img"
                height="140"
                image={imageUrl}
                alt="Weather background"
            />
            <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                    Weather Info
                </Typography>
                <Typography component={'span'} variant="body2" sx={{ color: 'text.secondary' }}>
                    <h2>City: {data.city} & Humidity: {data.humidity}</h2>
                    <h4>Feels: {data.feels}</h4>
                    <h4>Temp: {data.temp}</h4>
                    <h4>Temp Max: {data.temp_max}</h4>
                    <h4>Temp Min: {data.temp_min}</h4>
                </Typography>
            </CardContent>
        </Card>
        </div>
    );
}
