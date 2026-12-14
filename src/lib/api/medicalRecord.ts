import { api } from "./api";

/** Cartella clinica di un paziente, dato l'id del PAZIENTE (non della cartella). Usato dal medico. */
export const getMedicalRecordById = (id: number) => {
    return api.get(`/medicalRecords/patient/${id}`).then(res => res.data)
}

/** Cartella clinica del paziente loggato (il backend la ricava dal token). */
export const getMyMedicalRecord = () => {
    return api.get("/medicalRecords/me").then(res => res.data)
}
