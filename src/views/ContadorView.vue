<template>
  <div>
    <Contador title="Contador 1" v-bind:inicio="4 + 4" v-bind:mostrar="true" />
    <Contador title="Contador 2" :inicio="4" v-bind:mostrar="false"/>
  </div>
</template>

<script>
import Contador from "../components/Contador.vue";
export default {
  components: {
    Contador,
  },
};
</script>

<style></style>
