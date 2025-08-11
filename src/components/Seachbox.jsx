 import TextField from '@mui/material/TextField';
import './SearchBox.css' 
export default function SearchBox({value ,onChange}) {
  

    return (
        <>
            <TextField   className="search-box" id="city" variant="filled" placeholder="Enter your city name here...." value={value} onChange={onChange} style={{ color: "white", background: "white" }} />
        </>
    )
}