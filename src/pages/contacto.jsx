
import { Box, Typography } from '@mui/material'

function Contacto() {
  return (
    <Box sx={{ background: '#080808', color: '#fff', minHeight: '150vh', p: 13 }}>
      <Typography variant="h2">
        CONTACTO
      </Typography>

      <Typography sx={{ color: '#aaa', mt: 3 }}>
        Ponte en contacto con nuestro equipo.
      </Typography>
    </Box>
  )
}

export default Contacto
