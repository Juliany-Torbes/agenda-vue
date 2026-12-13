import { ref, watch } from 'vue';

// Escondidos: só este módulo usa.
const CHAVE = 'agenda-de-entregas-vue';

const ENTREGAS_INICIAIS = [
    { id: 1, materia: 'Matemática', tipo: 'prova', data: '2026-11-18', feita: false },
    { id: 2, materia: 'História', tipo: 'trabalho', data: '2026-11-25', feita: false },
    { id: 3, materia: 'Português', tipo: 'trabalho', data: '2026-11-10', feita: true },
    { id: 4, materia: 'Inglês', tipo: 'apresentacao', data: '2026-11-20', feita: false }
];

function carregarEntregas() {
    const salvas = localStorage.getItem(CHAVE);
    if (salvas === null) {
        return ENTREGAS_INICIAIS;
    }
    return JSON.parse(salvas);
}

function salvarEntregas(lista) {
    localStorage.setItem(CHAVE, JSON.stringify(lista));
}

// Exportados: as páginas usam.
export const entregas = ref(carregarEntregas());

watch(entregas, salvarEntregas, { deep: true });

export function adicionarEntrega(entrega) {
    entregas.value.push(entrega);
}

export function alternarFeita(entrega) {
    entrega.feita = !entrega.feita;
}

export function apagarEntrega(entrega) {
    entregas.value.splice(entregas.value.indexOf(entrega), 1);
}