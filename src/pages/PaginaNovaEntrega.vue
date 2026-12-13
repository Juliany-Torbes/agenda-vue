<script setup>
import { useRouter } from 'vue-router';
import { adicionarEntrega } from '../entregas.js';
import FormularioEntrega from '../components/FormularioEntrega.vue';

const router = useRouter();

function adicionarEIr(entrega) {
    adicionarEntrega(entrega);
    router.push('/');
}
</script>

<template>
    <main class="painel pagina-simples">
        <section class="cartao nova-entrega">
            <FormularioEntrega @adicionar="adicionarEIr" />
        </section>
    </main>
</template>