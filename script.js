function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
  }
  
  function simular() {
    const nivel = document.getElementById("tecnologia").value;
    const resultado = document.getElementById("resultado");
  
    let producao, impacto;
  
    if (nivel === "baixo") {
      producao = "80 toneladas";
      impacto = "Alto";
    } else if (nivel === "medio") {
      producao = "100 toneladas";
      impacto = "Médio";
    } else {
      producao = "120 toneladas";
      impacto = "Baixo";
    }
  
    resultado.innerHTML = `
      <p><strong>Produção:</strong> ${producao}</p>
      <p><strong>Impacto Ambiental:</strong> ${impacto}</p>
    `;
  }