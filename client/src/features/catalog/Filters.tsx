import { useFetchFiltersQuery } from './catalogApi';

export default function Filters() {//component mounts
  const {data} = useFetchFiltersQuery();//hook from RTK query to fetch filters from the API
  console.log(data);
  return (
    <div>Filters go here...</div>
  )
}
