import { AppBar, Badge, Box, IconButton, LinearProgress, List, ListItem, Toolbar, Typography } from "@mui/material";
import { DarkMode, LightMode, ShoppingCart } from "@mui/icons-material";
import { NavLink } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/store";
import { setDarkMode } from "./uiSlice";

const midLinks= [
    {title: 'catalog', path: '/catalog'},
    {title: 'about',  path: '/about'},
    {title: 'contact', path:'/contact'}
]
const rightLinks = [
    {title: 'login', path: '/catalog'},
    {title: 'register',  path: '/register'}
]
const navStyle=[
    {color: 'inherit', 
                        typography: 'h6',
                        textDecoration: 'none',
                        '&:hover': {
                            color: 'grey.500'
                        },
                        '&.active': {
                            color: 'yellow'
                        }
                    }
]


export default function NavBar() {
    const {isLoading} = useAppSelector(state => state.ui);// from redux store, uiSlice.ts, initialState
    const dispatch = useAppDispatch();
    return (
    <AppBar position="fixed">
        <Toolbar sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <Box display='flex' alignItems='center'>
                <Typography component={NavLink} sx={navStyle} to='/' variant="h6">Martha Garcia Portfolio</Typography>
            <IconButton onClick={() => dispatch(setDarkMode())} sx={{ml: 1}}>
                {DarkMode ? <DarkMode sx={{color:"#000"}}/> : <LightMode sx={{color:"yellow"}} />}
            </IconButton>
            </Box>
            
            <List sx={{display: 'flex'}}>
                {midLinks.map(({title, path}) =>(
                <ListItem
                    component={NavLink}
                    to={path}
                    key={path}
                    sx={navStyle}
                >
                    {title.toUpperCase()}
                </ListItem>
            ))}
            </List>
            <Box display='flex' alignItems='center'>
                <IconButton component={NavLink} to='/basket' size="large" sx={{color: 'inherit'}}>
                    <Badge badgeContent='4' color="secondary">
                        <ShoppingCart />                   
                    </Badge>
                </IconButton>
            </Box>
            
            <List sx={{display: 'flex'}}>
                {rightLinks.map(({title, path}) =>(
                <ListItem
                    component={NavLink}
                    to={path}
                    key={path}
                    sx={navStyle}
                >
                    {title.toUpperCase()}
                </ListItem>
            ))}
            </List> 
        </Toolbar>
        {isLoading && (
            <Box sx={{width: '100%'}}>
            <LinearProgress color="secondary" />
            </Box>
        )}
    </AppBar>
  )
}