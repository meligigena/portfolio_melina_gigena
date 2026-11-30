import codexFile from '../../assets/certificados/Certificado Curso Completo de Codex - Udemy.pdf?url';
import awsFile from '../../assets/certificados/Certificación AWS Cloud Practitioner Essentials.pdf?url';
import pythonFile from '../../assets/certificados/certificado Python.pdf?url';
import cambridgeFile from '../../assets/certificados/FCE - Melina Gigena.pdf?url';
import codexPreview from '../assets/certificates/codex.webp';
import awsPreview from '../assets/certificates/aws.webp';
import pythonPreview from '../assets/certificates/python.webp';
import cambridgePreview from '../assets/certificates/cambridge.webp';

export const certificates = [
  { id: 'codex', title: { es: 'Curso Completo de Codex', en: 'Complete Codex Course' }, issuer: 'Udemy', date: { es: 'Octubre de 2026', en: 'October 2026' }, kind: { es: 'Curso finalizado', en: 'Completed course' }, file: codexFile, preview: codexPreview, previewWidth: 900, previewHeight: 670, filename: 'Melina-Gigena-Codex.pdf' },
  { id: 'aws', title: 'AWS Cloud Practitioner Essentials', issuer: 'AWS Training & Certification', date: { es: 'Mayo de 2026', en: 'May 2026' }, kind: { es: 'Curso finalizado', en: 'Completed course' }, file: awsFile, preview: awsPreview, previewWidth: 901, previewHeight: 696, filename: 'Melina-Gigena-AWS-Essentials.pdf' },
  { id: 'python', title: { es: 'Fundamentos de programación · Python', en: 'Programming fundamentals · Python' }, issuer: { es: 'Consejo Profesional de Ciencias Informáticas de Córdoba', en: 'Córdoba IT Professional Council' }, date: { es: 'Diciembre de 2022', en: 'December 2022' }, kind: { es: 'Certificación', en: 'Certification' }, file: pythonFile, preview: pythonPreview, previewWidth: 900, previewHeight: 1273, filename: 'Melina-Gigena-Python.pdf' },
  { id: 'cambridge', title: 'First Certificate in English · B2', issuer: 'Cambridge Assessment English', date: { es: 'Diciembre de 2021', en: 'December 2021' }, kind: { es: 'Constancia de resultados', en: 'Statement of results' }, file: cambridgeFile, preview: cambridgePreview, previewWidth: 901, previewHeight: 1273, filename: 'Melina-Gigena-Cambridge-B2.pdf' },
];
