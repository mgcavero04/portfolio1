import Grid2 from "@mui/material/Grid2/Grid2";
import { useFetchProductsQuery } from "./catalogApi";
import ProductList from "./ProductList";
import Filters from "./Filters";



export default function Catalog() {
  const {data, isLoading} = useFetchProductsQuery();//hook from RTK query to fetch products from the API
  if (isLoading || !data) return <h3>Loading...</h3>
  return (
    <Grid2 container spacing={4}>
      <Grid2 size={3}>  
        <Filters />
      </Grid2>
      <Grid2 size={9}>
        <ProductList products={data} />
      </Grid2>
    </Grid2>
      
  )
}