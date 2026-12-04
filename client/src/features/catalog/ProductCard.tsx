import { Button, Card, CardActions, CardContent, CardMedia, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import type { Product } from "../../app/models/product";
import { useAddItemToBasketMutation } from "../basket/basketApi";



type Props = {
    product: Product
}
export default function ProductCard({ product }: Props) {
    const [AddItemToBasket, { isLoading }] = useAddItemToBasketMutation();
    return (
   <Card elevation={3} sx={{ 
    width: 280, 
    margin: 2,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-betweem'
    }}>
        <CardMedia sx={{height:240, backgroundSize: 'cover'}}
        image={product.pictureUrl} title={product.name} />
        <CardContent>
            <Typography gutterBottom sx={{color: 'red'}}
            variant="subtitle2">
                {product.name}
            </Typography>
            <Typography
            variant="h6"
            sx={{color:"secondary.main" }}>
                ${(product.price/100).toFixed(2)}
            </Typography>
        </CardContent>
        <CardActions
        sx={{justifyContent: 'space-between'}}>
            <Button 
                   
                    onClick={() => AddItemToBasket({ productId: product.id, quantity: 1 })}
                    disabled={isLoading}
                >Add to cart</Button>
            <Button component={RouterLink} to={`/catalog/${product.id}`}>View</Button>

        </CardActions>
    </Card>
  )
}  