<template>
  <h1>{{ title }}</h1>
  <p>{{ numero }} <sup>2</sup>= {{ calculaCuadrado }}</p>
  <p>{{ numero }} <sup>2</sup>= {{ calculaCuadrado }}</p>
  <p>{{ numero }} <sup>2</sup>= {{ calculaCuadrado }}</p>
  <p>{{ numero }} <sup>2</sup>= {{ calculaCubo }}</p>
  <p>{{ numero }} <sup>2</sup>= {{ obtenerCubo() }}</p>
  <div>
    <button @:click="incrementar()">+1</button>
    <button v-on:click="decrementar()">-1</button>
    <button v-show="mostrar">prueba</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      numero: this.inicio,
      titulo: "Contador",
    };
  },
  methods: {
    obtenerCuadrado() {
      console.log("Entro a obtener Cuadrado");
      return this.numero * this.numero;
    },
    obtenerCubo() {
      return this.numero * this.numero * this.numero;
    },
    incrementar() {
      console.log(this.title);
      this.numero++;
    },
    decrementar() {
      this.numero--;
    },
  },
  computed: {
    calculaCuadrado() {
      console.log("Entro a propiedad computada");
      return this.numero * this.numero;
    },
    calculaCubo() {
      console.log("Entro a propiedad computada");
      return this.numero * this.numero * this.numero;
    },
  },
  /*props: ["title","inicio","mostrar"], declaracion basica de props*/
  props: {
    title: String,
    inicio: {
      type: Number,
      default: 99,
      validator(value){
        return value > 10;
      }
    },
    mostrar: Boolean,
  },
  /* String, Number, Boolean, Array, Objetc, Date, Funcion, BigInt*/
};
</script>

<style></style>
