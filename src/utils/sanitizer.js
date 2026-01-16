// Función para sanitizar datos y prevenir XSS e inyecciones
export const sanitizeInput = (input) => {
  if (!input) return '';
  
  return String(input)
    .replace(/&/g, '&amp;')      // & → &amp;
    .replace(/</g, '&lt;')        // < → &lt;
    .replace(/>/g, '&gt;')        // > → &gt;
    .replace(/"/g, '&quot;')      // " → &quot;
    .replace(/'/g, '&#39;')       // ' → &#39;
    .replace(/;/g, '&#59;')       // ; → &#59;
    .replace(/--/g, '&#45;&#45;') // -- → &#45;&#45;
    .trim();
};

// Función para remover caracteres peligrosos
export const stripDangerousChars = (input) => {
  if (!input) return '';
  
  return String(input)
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // Remover <script>
    .replace(/<[^>]+>/g, '')                                              // Remover todas las etiquetas HTML
    .replace(/[;'"-]/g, '')                                               // Remover caracteres peligrosos
    .trim();
};
