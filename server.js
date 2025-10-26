import express from 'express';
import cors from 'cors';
import { query } from './db.js';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta básica para verificar que el backend responde
app.get('/', (req, res) => {
  res.json({ message: 'API funcionando' });
});

// Ruta para probar conexión con la base de datos
app.get('/test-db', async (req, res) => {
  try {
    const result = await query('SELECT * FROM usuarios');
    res.json(result.rows);
  } catch (error) {
    console.error('Error al conectar con la base de datos:', error);
    res.status(500).json({ error: 'Error al conectar con la BD' });
  }
});

// GET /usuarios
// Devuelve todos los usuarios de la tabla "usuarios"
app.get('/usuarios', async (req, res) => {
  try {
    const result = await query('SELECT * FROM usuarios');
    res.json(result.rows);
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({ error: 'No se pudo obtener la lista de usuarios' });
  }
});

// POST /usuarios
// Crea un nuevo usuario en la base de datos
app.post('/usuarios', async (req, res) => {
  const { nombre, correo, contraseña } = req.body;

  try {
    const insertQuery = `
      INSERT INTO usuarios (nombre, correo, contraseña)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;
    const values = [nombre, correo, contraseña];

    const result = await query(insertQuery, values);

    res.status(201).json({
      message: 'Usuario creado correctamente',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error al crear usuario:', error);
    res.status(500).json({ error: 'No se pudo crear el usuario' });
  }
});

// Puerto donde escucha el servidor
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
