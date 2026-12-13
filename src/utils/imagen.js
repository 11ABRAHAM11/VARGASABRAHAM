export function reducirImagen(archivo, alTerminar) {

  const lector = new FileReader();

  lector.onload = () => {
    const img = new Image();

    img.onload = () => {
      let ladoMayor = img.width;
      if (img.height > img.width) {
        ladoMayor = img.height;
      }

      let escala = 1;
      if (ladoMayor > 400) {
        escala = 400 / ladoMayor;
      }

      const canvas = document.createElement('canvas');
      canvas.width = img.width * escala;
      canvas.height = img.height * escala;

      const contexto = canvas.getContext('2d');
      contexto.drawImage(img, 0, 0, canvas.width, canvas.height);

      const resultado = canvas.toDataURL('image/jpeg', 0.7);
      alTerminar(resultado);
    };

    img.src = lector.result;
  };

  lector.readAsDataURL(archivo);
}