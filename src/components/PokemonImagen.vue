<template>
  <div class="pokemon-container">
    <img :src="srcImagen" alt="No se puede renderizar la imagen" />
  </div>
</template>
 
<script>
export default {
  props: {
    pokemonId: {
      type: Number,
      required: true,
    },
  },
  computed: {
    srcImagen() {
      return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${this.pokemonId}.svg`;
    },
  },
   /* Desmontaje de un componente*/
  
  beforeUnmount() {
    console.log("beforeUnmount: justo antes de que el componente sea destruido");
  },

  unmounted(){
    console.log("unmounted: el componente fue destruido y removido del DOM");
  },
};
</script>
 
<style scoped>
img {
  height: 200px;
  right: 32%;
}

.pokemon-container {
  height: 200px;
}
</style>