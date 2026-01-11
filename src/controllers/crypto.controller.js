import crypto from 'crypto';
import bcrypt from 'bcrypt';

// VULNERABLE: Texto plano
export const plainText = async (req, res) => {
  const { password } = req.body;
  
  // Solo muestra cómo se guardaría (no guardamos en BD por simplicidad)
  res.json({ 
    method: 'Texto plano',
    stored: password,
    warning: 'VULNERABLE: Contraseña visible para cualquiera'
  });
};

// VULNERABLE: MD5
export const md5Hash = async (req, res) => {
  const { password } = req.body;
  
  const hash = crypto.createHash('md5').update(password).digest('hex');
  
  res.json({ 
    method: 'MD5',
    hash: hash,
    warning: 'VULNERABLE: MD5 es fácil de romper con rainbow tables'
  });
};

// SEGURO: bcrypt
export const bcryptHash = async (req, res) => {
  const { password } = req.body;
  
  const saltRounds = 10;
  const hash = await bcrypt.hash(password, saltRounds);
  
  res.json({ 
    method: 'bcrypt',
    hash: hash,
    info: 'SEGURO: bcrypt incluye salt y es resistente a ataques'
  });
};