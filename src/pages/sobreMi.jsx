
import { Box, Typography } from '@mui/material'

function Contacto() {

  return (
    <Box sx={{ background: '#080808', color: '#fff', minHeight: '150vh', p: 13 }}>
      <Typography variant="h2">
        ¿QUIERES UN MAPA?
      </Typography>

      <Typography sx={{ color: '#aaa', mt: 3 }}>
        Ponte al dia, con el historial.
      </Typography>
    </Box>
 
  )
}

export default Contacto
