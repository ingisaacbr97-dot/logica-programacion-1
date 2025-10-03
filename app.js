 // Solicitar los tres números
    let num1 = Number(prompt("Ingresa el primer número:"));
    let num2 = Number(prompt("Ingresa el segundo número:"));
    let num3 = Number(prompt("Ingresa el tercer número:"));

    // Verificar si son válidos
    if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
      console.log("Error: Debes ingresar valores numéricos.");
      document.getElementById("resultado").innerHTML = 
        "<p style='color:red;'>Error: Debes ingresar valores numéricos.</p>";
    } else {
      // Guardar en un arreglo
      let numeros = [num1, num2, num3];

      // Verificar si son iguales
      if (num1 === num2 && num2 === num3) {
        console.log("Los tres números son iguales:", numeros.join(", "));
        document.getElementById("resultado").innerHTML = 
          "<p>Los tres números son iguales: " + numeros.join(", ") + "</p>";
      } else {
        // Ordenar
        let mayorAMenor = [...numeros].sort((a, b) => b - a);
        let menorAMayor = [...numeros].sort((a, b) => a - b);

        // Identificar mayor, centro y menor
        let mayor = mayorAMenor[0];
        let centro = mayorAMenor[1];
        let menor = mayorAMenor[2];

        console.log("De mayor a menor:", mayorAMenor.join(", "));
        console.log("De menor a mayor:", menorAMayor.join(", "));
        console.log("Mayor:", mayor, " | Centro:", centro, " | Menor:", menor);

        document.getElementById("resultado").innerHTML =
          "<p>De mayor a menor: " + mayorAMenor.join(", ") + "</p>" +
          "<p>De menor a mayor: " + menorAMayor.join(", ") + "</p>" +
          "<p>Mayor: " + mayor + " | Centro: " + centro + " | Menor: " + menor + "</p>";
      }
    }