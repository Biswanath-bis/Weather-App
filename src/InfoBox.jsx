import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';

export default function InfoBox({info}){
    let INIT_URL="https://media.istockphoto.com/id/94146417/photo/brown-layer-of-los-angeles-smog.webp?a=1&b=1&s=612x612&w=0&k=20&c=NGfKT9JBBCroUFA1FbUgMKcCiUmlE8S2B9yO7aoNizk=";
    let COLD_URL="https://plus.unsplash.com/premium_photo-1725584739831-93ab3574407c?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    let HOT_URL="https://images.unsplash.com/photo-1731440408708-a0aa5c5b4c05?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    let RAIN_URL="https://plus.unsplash.com/premium_photo-1670002347718-de1091111728?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";    
    return(
        <div>
            <h2>Weather Information</h2>
            <Card sx={{ maxWidth: 345 }}>
           <CardMedia
             sx={{ height: 140 }}
              image={info.humidity>80 ? RAIN_URL: info.temp>15 ? HOT_URL : COLD_URL}
              title="green iguana"
            />
           <CardContent>
           <Typography gutterBottom variant="h5" component="div">
            {info.city}{info.humidity>80 ? <ThunderstormIcon/> :info.temp>15 ? <SunnyIcon/> :<AcUnitIcon/>}
            
           </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
           <p>Temp:{info.temp}&deg;c</p>
           <p>TempMin:{info.tempMin}&deg;c</p>
           <p>TempMax:{info.tempMax}&deg;c</p>
           <p>Humidity:{info.humidity}</p>
           <p>The weather can be describe as <b>{info.weather}</b> and feels like {info.feelsLike}&deg;c</p>
          </Typography>
         </CardContent>
         </Card>
     
        </div>
    );
}   