import { useState } from 'react'
import { Box, Typography, TextField, Button, Stack } from '@mui/material'




function Contacto() {
  const [form, setForm] = useState({ nombre: '', email: '', mensaje: '' })

 const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(form)
    setForm({ nombre: '', email: '', mensaje: '' })
  }


  return (
    <Box sx={{ position: 'relative', background: '#080808', color: '#fff', center: '20vh', p: 5, overflow: 'hidden' }}>

    
    <img src= 'public/img_de_contacto.jpg' alt='icon'
        style= {{width: '10%', heigth:'70%' }}></img>



      <Typography variant="h2">
        CONTACTO
      </Typography>

      <Typography sx={{ color: '#aaa', mt: 2 }}>
        Ponte en contacto con nuestro equipo.
      </Typography>


 <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ mt: 4, maxWidth: 300 }}
      >

      <Stack spacing={2}>

     <TextField
            name="nombre"
            label="Nombre"
            variant="outlined"
            value={form.nombre}
            onChange={handleChange}
            required
            fullWidth
            sx={{
              '& .MuiOutlinedInput-root': {
                color: '#fff',
                '& fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
                '&:hover fieldset': { borderColor: '#e63946' },
                '&.Mui-focused fieldset': { borderColor: '#e63946' },
              },
              '& .MuiInputLabel-root': { color: '#aaa' },
              '& .MuiInputLabel-root.Mui-focused': { color: '#e63946' },
            }}
         />

    <TextField




            name="email"
            label="Correo electrónico"
            type="email"
            variant="outlined"
            value={form.email}
            onChange={handleChange}
            required
            fullWidth
            sx={{
            '& .MuiOutlinedInput-root': {
            color: '#fff',
            '& fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
            '&:hover fieldset': { borderColor: '#e63946' },
            '&.Mui-focused fieldset': { borderColor: '#e63946' },
            },
            '& .MuiInputLabel-root': { color: '#aaa' },
            '& .MuiInputLabel-root.Mui-focused': { color: '#e63946' },
            }}
          />

       <TextField
            name="mensaje"
            label="Mensaje"
            variant="outlined"
            value={form.mensaje}
            onChange={handleChange}
            required
            fullWidth
            multiline
            rows={5}
            sx={{
              '& .MuiOutlinedInput-root': {
                color: '#fff',
                '& fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
                '&:hover fieldset': { borderColor: '#e63946' },
                '&.Mui-focused fieldset': { borderColor: '#e63946' },
              },
              '& .MuiInputLabel-root': { color: '#aaa' },
              '& .MuiInputLabel-root.Mui-focused': { color: '#e63946' },
            }}
        />

                  <Button
                   type="submit"
                    variant="contained"
                    size="large"
                   sx={{
                   bgcolor: '#e63946',
                   alignSelf: 'flex-start',
                   px: 4,
                   '&:hover': { bgcolor: '#c62d39' },
             }}
                    >
                     Enviar
                  </Button>


        </Stack>
      </Box>
    </Box>
  )
}

export default Contacto
