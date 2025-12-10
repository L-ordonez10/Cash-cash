const urlApiHS = `https://api.hsforms.com/submissions/v3/integration/submit/50779749/c9cea036-9ad2-44e0-b830-0b5731b008a1`;
import Swal from "sweetalert2";
const formatDataForHubSpot = (data: any) => {
    const formattedFields = Object.keys(data).map((key) => ({
        name: key,
        value: data[key],
    }));
    return formattedFields;
}

export const submitToHubSpot = async (data: any, context: any) => {
    const body = {
        fields: formatDataForHubSpot(data),
        context: context
    }
    const response = await fetch(urlApiHS, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body),
    });

    if(!response.ok){
        Swal.fire({
            icon: 'error',
            title: '¡Error al enviar el formulario!',
            text: 'Por favor, inténtalo de nuevo más tarde.',
            showConfirmButton: true
        });
    }else{
        Swal.fire({
            icon: 'success',
            title: '¡Formulario enviado con éxito!',
            showConfirmButton: false,
            timer: 2000
        });
    }

    return response;
};  