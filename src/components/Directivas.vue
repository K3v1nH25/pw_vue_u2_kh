<template>
  <div>
    <h3>Directiva</h3>
    <label for="id_nombre">Nombre</label>
    <input v-model="nombre" id="id_nombre" type="text" />
    <p>{{ nombre }}</p>

    <label for="id_apellido">Apellido</label>
    <input v-model="apellido" id="id_apellido" type="text" />

    <button v-on:click="imprimirNombre(), imprimirApellido()">
      Imprimir Nombre
    </button>
    <button  v-on:click="agregarEstudiante()">Agregar estudainte</button>
    <h1>{{ arreglo[0] }}</h1>

    <ul>
      <li v-show="nombre" v-for="{ nombre, apellido } in arreglo" :key="nombre">
        {{ nombre }} - {{ apellido }}
      </li>
    </ul>

    <h2>Ahora Tabla</h2>

    <table border="5">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Apellido</th>
        </tr>
      </thead>
      <tbody>
        <tr v-show="nombre!==null" v-for="{nombre, apellido} in arreglo" :key="nombre">
            <td>{{nombre}}</td>
            <td>{{apellido}}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  data() {
    return {
      nombre: null,
      apellido: null,
      arreglo: [],
    };
  },
  methods: {
    imprimirNombre() {
      console.log(this.nombre);
    },
    imprimirApellido() {
      console.log(this.apellido);
    },
    agregarEstudiante() {
      const estu = {
        nombre: this.nombre,
        apellido: this.apellido,
      }; /* objetos creados a partir del input*/

      console.log("Se agrega estudiante");
      console.log(estu);
      this.arreglo.push(estu);
      this.limpiarFormulario();
    },
    limpiarFormulario() {
      this.nombre = null;
      this.apellido = null;
    },
  },
};
</script>

<style>
</style>