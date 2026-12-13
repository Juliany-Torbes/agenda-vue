<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { entregas, alternarFeita, apagarEntrega } from '../entregas.js';
import { formatarData, nomearTipo } from '../agenda.js';

const route = useRoute();
const router = useRouter();

const entrega = computed(() => entregas.value.find((item) => item.id === Number(route.params.id)));

function voltar() {
    router.back();
}

function apagarEIr() {
    apagarEntrega(entrega.value);
    router.replace('/');
}
</script>

<template>
    <main class="painel pagina-simples">
        <section v-if="entrega" class="cartao pagina-entrega" :data-tipo="entrega.tipo">
            <h2>{{ entrega.materia }}</h2>
            <p><span class="etiqueta">{{ nomearTipo(entrega.tipo) }}</span></p>
            <p>Data: {{ formatarData(entrega.data) }}</p>
            <p>{{ entrega.feita ? 'Já foi feita' : 'Ainda não foi feita' }}</p>

            <div class="botoes">
                <button type="button" @click="voltar">Voltar</button>
                <button type="button" @click="alternarFeita(entrega)">
                    {{ entrega.feita ? 'Reabrir' : 'Marcar como feita' }}
                </button>
                <button type="button" class="botao-apagar" @click="apagarEIr">Apagar</button>
            </div>
        </section>

        <section v-else class="cartao">
            <h2>Entrega não encontrada</h2>
            <RouterLink to="/">Ir para a agenda</RouterLink>
        </section>
    </main>
</template>