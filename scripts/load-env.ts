/**
 * Carrega .env.local antes de qualquer outro import que use process.env.
 * Uso: import "./load-env" como primeira linha do script.
 */
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });
