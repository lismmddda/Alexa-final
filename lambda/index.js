const Alexa = require('ask-sdk-core');


const RECETAS = [
    {
        titulo: 'flan napolitano',
        tipo: 'postres',
        ingredientes: ['leche condensada', 'leche evaporada', 'huevo', 'azúcar', 'vainilla'],
        pasos_manual:
            'Paso 1: Mezcla todos los ingredientes en una licuadora. ' +
            'Paso 2: Carameliza azúcar en un molde. ' +
            'Paso 3: Vacía la mezcla en el molde. ' +
            'Paso 4: Hornea a baño maría por 45 minutos. ' +
            'Paso 5: Deja enfriar y refrigera antes de servir.'
    },
    {
        titulo: 'brownies',
        tipo: 'postres',
        ingredientes: ['mantequilla', 'chocolate', 'azúcar', 'huevos', 'harina'],
        pasos_manual:
            'Paso 1: Derrite la mantequilla con el chocolate. ' +
            'Paso 2: Agrega azúcar y mezcla. ' +
            'Paso 3: Añade los huevos y la harina. ' +
            'Paso 4: Coloca la mezcla en un molde. ' +
            'Paso 5: Hornea hasta obtener una textura húmeda.'
    },
    {
        titulo: 'pastel de tres leches',
        tipo: 'postres',
        ingredientes: ['harina', 'huevos', 'leche condensada', 'leche evaporada', 'crema'],
        pasos_manual:
            'Paso 1: Prepara un bizcocho con harina y huevos. ' +
            'Paso 2: Hornea el bizcocho. ' +
            'Paso 3: Mezcla las tres leches. ' +
            'Paso 4: Baña el bizcocho con la mezcla. ' +
            'Paso 5: Refrigera antes de servir.'
    },
    {
        titulo: 'fajitas de pollo',
        tipo: 'platillos',
        ingredientes: ['pechuga de pollo', 'pimientos', 'cebolla', 'condimentos'],
        pasos_manual:
            'Paso 1: Corta el pollo y los vegetales en tiras. ' +
            'Paso 2: Sazona el pollo. ' +
            'Paso 3: Saltea el pollo en una sartén. ' +
            'Paso 4: Añade los pimientos y la cebolla. ' +
            'Paso 5: Sirve con tortillas calientes.'
    },
    {
        titulo: 'pasta al pesto',
        tipo: 'platillos',
        ingredientes: ['pasta', 'albahaca', 'aceite de oliva', 'piñones', 'queso parmesano'],
        pasos_manual:
            'Paso 1: Cocina la pasta. ' +
            'Paso 2: Mezcla albahaca, aceite, piñones y queso para hacer el pesto. ' +
            'Paso 3: Escurre la pasta. ' +
            'Paso 4: Mezcla la pasta con la salsa pesto. ' +
            'Paso 5: Sirve caliente.'
    },
    {
        titulo: 'enchiladas verdes',
        tipo: 'platillos',
        ingredientes: ['tortillas', 'pollo', 'salsa verde', 'queso', 'crema'],
        pasos_manual:
            'Paso 1: Rellena las tortillas con pollo. ' +
            'Paso 2: Baña las tortillas con salsa verde. ' +
            'Paso 3: Agrega queso encima. ' +
            'Paso 4: Gratina por unos minutos. ' +
            'Paso 5: Sirve con crema.'
    },
    {
        titulo: 'agua de horchata',
        tipo: 'bebidas',
        ingredientes: ['arroz', 'agua', 'azúcar', 'canela', 'leche'],
        pasos_manual:
            'Paso 1: Remoja el arroz con canela. ' +
            'Paso 2: Licúa la mezcla. ' +
            'Paso 3: Cuela bien. ' +
            'Paso 4: Agrega leche y azúcar. ' +
            'Paso 5: Servir fría.'
    },
    {
        titulo: 'café helado',
        tipo: 'bebidas',
        ingredientes: ['café', 'hielo', 'leche', 'azúcar', 'crema'],
        pasos_manual:
            'Paso 1: Prepara café fuerte. ' +
            'Paso 2: Licúa el café con hielo y azúcar. ' +
            'Paso 3: Agrega leche al gusto. ' +
            'Paso 4: Sirve en un vaso. ' +
            'Paso 5: Decora con crema.'
    },
    {
        titulo: 'limonada con menta',
        tipo: 'bebidas',
        ingredientes: ['jugo de limón', 'hojas de menta', 'azúcar', 'agua mineral'],
        pasos_manual:
            'Paso 1: Exprime los limones. ' +
            'Paso 2: Machaca suavemente las hojas de menta. ' +
            'Paso 3: Mezcla limón, menta y azúcar. ' +
            'Paso 4: Agrega agua mineral. ' +
            'Paso 5: Sirve fría.'
    }
];

// ------------------- HANDLER DE INICIO -------------------
const LaunchRequestHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'LaunchRequest';
    },
    handle(handlerInput) {
        return handlerInput.responseBuilder
            .speak('Bienvenido a Chef Virtual. ¿Qué deseas preparar hoy?')
            .reprompt('Puedes pedirme recetas por tipo o buscar por ingredientes.')
            .getResponse();
    }
};


const MostrarRecetasIntentHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
            && Alexa.getIntentName(handlerInput.requestEnvelope) === 'MostrarRecetasIntent';
    },
    handle(handlerInput) {
        const tipoReceta = handlerInput.requestEnvelope.request.intent.slots?.TIPO_RECETA?.value?.toLowerCase() ?? null;

        if (!tipoReceta) {
            return handlerInput.responseBuilder
                .speak('¿Qué tipo de recetas deseas ver? Tengo postres, platillos o bebidas.')
                .reprompt('Dime un tipo de receta.')
                .getResponse();
        }

        const recetasFiltradas = RECETAS.filter(r => r.tipo === tipoReceta);
        const speakOutput = recetasFiltradas.length === 0
            ? `No tengo recetas de ${tipoReceta}.`
            : `Algunos ${tipoReceta} son: ${recetasFiltradas.map(r => r.titulo).join(', ')}.`;

        return handlerInput.responseBuilder.speak(speakOutput).reprompt().getResponse();
    }
};


const BuscarRecetaIntentHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
            && Alexa.getIntentName(handlerInput.requestEnvelope) === 'BuscarRecetaIntent';
    },
    handle(handlerInput) {
        let ingrediente = handlerInput.requestEnvelope.request.intent.slots.ingrediente?.value?.toLowerCase() ?? null;
        if (ingrediente) ingrediente = ingrediente.replace(/^con /, '').trim();

        const resultados = ingrediente
            ? RECETAS.filter(r => r.ingredientes.some(i => i.includes(ingrediente)))
            : [];

        const speakOutput = !ingrediente
            ? '¿Qué ingrediente deseas buscar?'
            : resultados.length === 0
                ? `No encontré recetas con ${ingrediente}.`
                : `Encontré recetas con ${ingrediente}: ${resultados.map(r => r.titulo).join(', ')}.`;

        return handlerInput.responseBuilder.speak(speakOutput).reprompt().getResponse();
    }
};


const DetalleRecetaIntentHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
            && Alexa.getIntentName(handlerInput.requestEnvelope) === 'DetalleRecetaIntent';
    },
    handle(handlerInput) {
        let nombreReceta =
            handlerInput.requestEnvelope.request.intent.slots.nombreReceta?.value?.toLowerCase() ?? null;

        if (nombreReceta) {
            nombreReceta = nombreReceta.replace(/^(la receta del |del |de |cómo se prepara )/, '').trim();
        }

        const receta = RECETAS.find(r => r.titulo === nombreReceta);

        if (!nombreReceta) {
            return handlerInput.responseBuilder
                .speak('¿De qué receta deseas los detalles?')
                .reprompt('Por ejemplo: flan napolitano.')
                .getResponse();
        }

        if (!receta) {
            return handlerInput.responseBuilder
                .speak(`No tengo la receta de ${nombreReceta}.`)
                .reprompt('¿Quieres otra receta?')
                .getResponse();
        }

   
        const speakOutput =
            `La receta de ${receta.titulo} lleva: ${receta.ingredientes.join(', ')}. ` +
            `Los pasos son los siguientes: ${receta.pasos_manual}`;

        return handlerInput.responseBuilder
            .speak(speakOutput)
            .reprompt('¿Quieres escuchar otra receta?')
            .getResponse();
    }
};


const ResumenRecetasIntentHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
            && Alexa.getIntentName(handlerInput.requestEnvelope) === 'ResumenRecetasIntent';
    },
    handle(handlerInput) {
        let speakOutput = 'Aquí tienes un resumen: ';

        const postres = RECETAS.filter(r => r.tipo === 'postres').map(r => r.titulo).join(', ');
        const platillos = RECETAS.filter(r => r.tipo === 'platillos').map(r => r.titulo).join(', ');
        const bebidas = RECETAS.filter(r => r.tipo === 'bebidas').map(r => r.titulo).join(', ');

        speakOutput += `En postres: ${postres}. `;
        speakOutput += `En platillos: ${platillos}. `;
        speakOutput += `En bebidas: ${bebidas}.`;

        return handlerInput.responseBuilder.speak(speakOutput).reprompt().getResponse();
    }
};

const HelpIntentHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
            && Alexa.getIntentName(handlerInput.requestEnvelope) === 'AMAZON.HelpIntent';
    },
    handle(handlerInput) {
        return handlerInput.responseBuilder
            .speak('Puedo mostrar recetas, buscar por ingredientes o darte pasos detallados de una receta.')
            .reprompt()
            .getResponse();
    }
};

const CancelAndStopIntentHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
            && ['AMAZON.CancelIntent', 'AMAZON.StopIntent'].includes(Alexa.getIntentName(handlerInput.requestEnvelope));
    },
    handle(handlerInput) {
        return handlerInput.responseBuilder.speak('¡Hasta luego!').getResponse();
    }
};

const ErrorHandler = {
    canHandle() {
        return true;
    },
    handle(handlerInput, error) {
        console.log('Error: ', error);
        return handlerInput.responseBuilder
            .speak('Lo siento, no entendí eso.')
            .reprompt('¿Puedes repetirlo?')
            .getResponse();
    }
};


exports.handler = Alexa.SkillBuilders.custom()
    .addRequestHandlers(
        LaunchRequestHandler,
        MostrarRecetasIntentHandler,
        BuscarRecetaIntentHandler,
        DetalleRecetaIntentHandler,
        ResumenRecetasIntentHandler,
        HelpIntentHandler,
        CancelAndStopIntentHandler
    )
    .addErrorHandlers(ErrorHandler)
    .lambda();
