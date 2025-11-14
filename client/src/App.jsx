import { AppBar, Toolbar, Typography, Container, Box, Stack, Button } from "@mui/material";
import { Link, Routes, Route, Outlet } from "react-router-dom";
import Home from "./Home.jsx";
import About from "./About.jsx";
import NotFound from "./NotFound.jsx";
import styles from "./App.module.css";
import { AuthContext } from "./AuthProvider.jsx";
import { useContext } from "react";

function App() {
  function Layout() {
    const { isLogged, logout, login } = useContext(AuthContext);

    return (
      <>
        <AppBar sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          boxShadow: '0 8px 32px rgba(102, 126, 234, 0.3)',
          height: 'auto'
        }}>
          <Toolbar sx={{ 
            justifyContent: "space-between",
            py: 2,
            px: 4
          }}>
            <Stack direction="row" spacing={2} alignItems="center">
              {/* <img 
                // src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23FFFFFF' rx='12'/%3E%3Crect width='100' height='100' fill='none' stroke='%23667eea' stroke-width='2' rx='12'/%3E%3Ctext x='50' y='65' font-size='36' font-weight='bold' fill='%23667eea' font-family='Arial, sans-serif' text-anchor='middle'%3ESNOW%3C/text%3E%3C/svg%3E"
                alt="ServiceNow"
                style={{
                  height: '55px',
                  width: '55px',
                  borderRadius: '8px'
                }}
              /> */}
              <Typography 
                variant="h5" 
                sx={{ 
                  fontWeight: 'bold',
                  color: 'white',
                  letterSpacing: '0.5px'
                }}
              >
                Incident Management
              </Typography>
            </Stack>

            <Stack 
              direction="row" 
              spacing={3}
              sx={{ 
                alignItems: 'center',
                display: { xs: 'none', sm: 'flex' }
              }}
            >
              {isLogged ? (
                <>
                  <Link 
                    className={styles.link} 
                    to="/"
                    style={{
                      color: 'white',
                      fontSize: '1rem',
                      fontWeight: '500',
                      transition: 'all 0.3s ease',
                      textDecoration: 'none',
                      padding: '8px 12px',
                      borderRadius: '4px',
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.2)'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                  >
                    Home
                  </Link>
                  <Link 
                    className={styles.link} 
                    to="/about"
                    style={{
                      color: 'white',
                      fontSize: '1rem',
                      fontWeight: '500',
                      transition: 'all 0.3s ease',
                      textDecoration: 'none',
                      padding: '8px 12px',
                      borderRadius: '4px',
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.2)'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                  >
                    About
                  </Link>
                  <Link 
                    className={styles.link} 
                    to="/does-not-exist"
                    style={{
                      color: 'white',
                      fontSize: '1rem',
                      fontWeight: '500',
                      transition: 'all 0.3s ease',
                      textDecoration: 'none',
                      padding: '8px 12px',
                      borderRadius: '4px',
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.2)'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                  >
                    404 Test
                  </Link>
                  <Button
                    onClick={logout}
                    sx={{
                      color: 'white',
                      backgroundColor: 'rgba(255, 67, 54, 0.8)',
                      '&:hover': {
                        backgroundColor: '#f44336'
                      },
                      fontWeight: '600',
                      px: 2,
                      py: 1
                    }}
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <Button
                  onClick={login}
                  sx={{
                    color: 'white',
                    backgroundColor: 'rgba(76, 175, 80, 0.8)',
                    '&:hover': {
                      backgroundColor: '#4caf50'
                    },
                    fontWeight: '600',
                    px: 2,
                    py: 1
                  }}
                >
                  Login with ServiceNow
                </Button>
              )}
            </Stack>
          </Toolbar>
        </AppBar>

        <Container sx={{ mt: 12 }}>
          <Outlet />
        </Container>
      </>
    );
  }

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
