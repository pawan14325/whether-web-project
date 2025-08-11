import Button from '@mui/material/Button';

export default function ButtonComponent ({fetchWhether}){
    return(
        <>
        <Button className='custom-button' variant="contained" onClick={fetchWhether} >Search </Button>  
        </>
    )
}