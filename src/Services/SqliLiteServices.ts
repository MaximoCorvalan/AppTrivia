// src/Services/useSqliteServices.ts
import { useSQLiteContext } from "expo-sqlite";

export function useSqliteServices() {
  const db = useSQLiteContext();

  const obtenerTablas = async () => {
    try {
      // 1) ver tablas reales
      const tablas = await db.getAllAsync(
        "SELECT name FROM sqlite_master WHERE type='table';",
      );
      console.log("TABLAS:", tablas);

      // 2) ojo con mayúsculas: SQLite NO distingue may/min en nombres,
      // pero igual conviene usar el nombre exacto
      const data = await db.getAllAsync("SELECT * FROM preguntas LIMIT 5;");
      return data;
    } catch (error: any) {
      alert("SQLITE ERROR:" + error);
      return null;
    }
  };

  const obtenerCantidadPreguntas = async () => {
    try {
      const row = await db.getFirstAsync<{ total: number }>(
        "SELECT COUNT(*) AS total FROM PREGUNTAS;",
      );

      const data = row?.total ?? 0;
      
      return data;
    } catch (error) {
      console.error("Error contando preguntas:", error);
      return 0;
    }
  };
  const obtenerSecciones = async () => {
    try {
      const rows = await db.getAllAsync<{ DESCRIPCION: string }>("SELECT DESCRIPCION FROM SECTION;");

      // rows = [{DESCRIPCION: "novato"}, {DESCRIPCION: "militante"}, ...]
      return rows.map((r) => r.DESCRIPCION);
    } catch (e) {
      console.log("Error leyendo SECTION:", e);
      return [];
    }
  };

  const ObtenerRespuestas = async (level: number) => {
    try
    {

      const respuestas = await db.getAllAsync<{
        RESP: string;
        CORRECTA: number;
      }>(
        "SELECT RESP, CORRECTA FROM RESPUESTAS WHERE IDPREGUNTA = ? ORDER BY RANDOM()",
        [level]
      );
      
      console.log(respuestas)
      
      return respuestas
    }catch (e) {
      alert("ERROR AL OBTENER RESPUESTA")
     
      return [];

  }
}

const ObtenerPregunta = async (level: number): Promise<string> => {
  try {
    const preguntas = await db.getAllAsync<{ TEXTO: string }>(
      "SELECT TEXTO FROM PREGUNTAS WHERE IDPREGUNTA = ?",
      [level]
    );

    if (preguntas.length === 0) return "";

    return preguntas[0].TEXTO;

  } catch (e) {
    alert("ERROR AL OBTENER PREGUNTA");
    return "";
  }
};

  return { obtenerTablas, obtenerCantidadPreguntas, obtenerSecciones ,ObtenerRespuestas,ObtenerPregunta};
}
