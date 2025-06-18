import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Política de Privacidad - Longevity Analytics',
  description: 'Política de privacidad y protección de datos de Longevity Analytics. Cumplimiento RGPD.',
}

export default function PrivacidadPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white mb-4">Política de Privacidad</h1>
          <p className="text-blue-100 text-lg">
            Protección de datos y privacidad en Longevity Analytics
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-lg max-w-none">
          
          {/* Introducción */}
          <section className="mb-12">
            <div className="bg-blue-50 border-l-4 border-blue-400 p-6 mb-8">
              <h2 className="text-xl font-semibold text-blue-800 mb-2">Compromiso con tu Privacidad</h2>
              <p className="text-blue-700">
                En Longevity Analytics, la protección de tus datos personales y de salud es nuestra máxima prioridad. 
                Esta política explica cómo recopilamos, utilizamos y protegemos tu información personal de acuerdo 
                con el Reglamento General de Protección de Datos (RGPD) y la legislación española aplicable.
              </p>
            </div>
          </section>

          {/* Responsable del Tratamiento */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">1. Responsable del Tratamiento</h2>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p><strong>Denominación:</strong> Longevity Analytics S.L.</p>
              <p><strong>CIF:</strong> B-12345678</p>
              <p><strong>Domicilio:</strong> [Dirección completa]</p>
              <p><strong>Email:</strong> privacidad@longevityanalytics.com</p>
              <p><strong>Teléfono:</strong> [Número de teléfono]</p>
              <p><strong>Delegado de Protección de Datos:</strong> dpo@longevityanalytics.com</p>
            </div>
          </section>

          {/* Datos que Recopilamos */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">2. Datos Personales que Recopilamos</h2>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-4">2.1. Datos de Identificación</h3>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li>Nombre y apellidos</li>
              <li>Documento de identidad (DNI/NIE/Pasaporte)</li>
              <li>Fecha de nacimiento</li>
              <li>Género</li>
              <li>Dirección postal</li>
              <li>Teléfono y email</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mb-4">2.2. Datos de Salud</h3>
            <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-4">
              <p className="text-red-800">
                <strong>Categoría Especial de Datos:</strong> Los datos de salud son considerados categoría especial 
                según el RGPD y reciben protección adicional.
              </p>
            </div>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li>Resultados de análisis clínicos y biomarcadores</li>
              <li>Historial médico relevante</li>
              <li>Información sobre medicamentos y suplementos</li>
              <li>Datos antropométricos (peso, altura, etc.)</li>
              <li>Información sobre estilo de vida y hábitos</li>
              <li>Datos genéticos (cuando aplique)</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mb-4">2.3. Datos de Navegación</h3>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li>Dirección IP</li>
              <li>Tipo de navegador y dispositivo</li>
              <li>Páginas visitadas y tiempo de navegación</li>
              <li>Cookies y tecnologías similares</li>
            </ul>
          </section>

          {/* Finalidades del Tratamiento */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">3. Finalidades del Tratamiento</h2>
            
            <div className="space-y-6">
              <div className="border-l-4 border-green-400 pl-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">3.1. Prestación de Servicios</h3>
                <p className="text-gray-600 mb-2"><strong>Base legal:</strong> Ejecución de contrato</p>
                <ul className="list-disc pl-6 space-y-1 text-gray-700">
                  <li>Procesamiento y análisis de muestras biológicas</li>
                  <li>Generación de informes personalizados</li>
                  <li>Recomendaciones basadas en resultados</li>
                  <li>Seguimiento de la evolución de biomarcadores</li>
                </ul>
              </div>

              <div className="border-l-4 border-blue-400 pl-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">3.2. Comunicación</h3>
                <p className="text-gray-600 mb-2"><strong>Base legal:</strong> Interés legítimo / Consentimiento</p>
                <ul className="list-disc pl-6 space-y-1 text-gray-700">
                  <li>Envío de resultados y informes</li>
                  <li>Comunicaciones sobre el servicio</li>
                  <li>Soporte técnico y atención al cliente</li>
                  <li>Información sobre nuevos servicios (con consentimiento)</li>
                </ul>
              </div>

              <div className="border-l-4 border-purple-400 pl-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">3.3. Mejora de Servicios</h3>
                <p className="text-gray-600 mb-2"><strong>Base legal:</strong> Interés legítimo</p>
                <ul className="list-disc pl-6 space-y-1 text-gray-700">
                  <li>Análisis estadísticos agregados y anonimizados</li>
                  <li>Investigación y desarrollo de nuevos biomarcadores</li>
                  <li>Mejora de algoritmos de interpretación</li>
                  <li>Optimización de la plataforma web</li>
                </ul>
              </div>
            </div>

            {/* Aviso sobre modificaciones de servicios */}
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-6">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-yellow-700">
                    <strong>Modificaciones de Servicios:</strong> Los paquetes de análisis y pruebas pueden modificarse. 
                    Te informaremos de cualquier cambio que afecte al tratamiento de tus datos personales.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Legitimación */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">4. Base Legal del Tratamiento</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-green-800 mb-2">Consentimiento Explícito</h3>
                <p className="text-green-700 text-sm">Para datos de salud y comunicaciones comerciales</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-800 mb-2">Ejecución de Contrato</h3>
                <p className="text-blue-700 text-sm">Para la prestación de servicios contratados</p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-semibold text-purple-800 mb-2">Interés Legítimo</h3>
                <p className="text-purple-700 text-sm">Para mejora de servicios y comunicaciones informativas</p>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg">
                <h3 className="font-semibold text-orange-800 mb-2">Obligación Legal</h3>
                <p className="text-orange-700 text-sm">Para cumplimiento de normativas sanitarias</p>
              </div>
            </div>
          </section>

          {/* Destinatarios */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">5. Destinatarios de los Datos</h2>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-4">5.1. Laboratorios Colaboradores</h3>
            <p className="mb-4">
              Compartimos datos necesarios con laboratorios certificados para el procesamiento de muestras. 
              Todos nuestros colaboradores están sujetos a estrictos acuerdos de confidencialidad y cumplimiento del RGPD.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mb-4">5.2. Proveedores de Servicios</h3>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Servicios de hosting y almacenamiento en la nube (con garantías de seguridad)</li>
              <li>Plataformas de comunicación y email marketing</li>
              <li>Servicios de pago y facturación</li>
              <li>Proveedores de soporte técnico</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mb-4">5.3. Transferencias Internacionales</h3>
            <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
              <p className="text-blue-800">
                En caso de transferencias fuera del EEE, garantizamos protección adecuada mediante 
                cláusulas contractuales tipo o decisiones de adecuación de la Comisión Europea.
              </p>
            </div>
          </section>

          {/* Conservación */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">6. Conservación de Datos</h2>
            <div className="space-y-4">
              <div className="border-l-4 border-gray-400 pl-4">
                <h3 className="font-semibold text-gray-800">Datos de Salud</h3>
                <p className="text-gray-600">Se conservan durante 10 años desde la última prestación de servicios, conforme a la normativa sanitaria.</p>
              </div>
              <div className="border-l-4 border-gray-400 pl-4">
                <h3 className="font-semibold text-gray-800">Datos de Identificación</h3>
                <p className="text-gray-600">Se conservan mientras exista relación contractual y 6 años adicionales para obligaciones fiscales.</p>
              </div>
              <div className="border-l-4 border-gray-400 pl-4">
                <h3 className="font-semibold text-gray-800">Datos de Navegación</h3>
                <p className="text-gray-600">Se conservan durante 2 años para análisis estadísticos y mejora de servicios.</p>
              </div>
            </div>
          </section>

          {/* Derechos del Usuario */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">7. Tus Derechos</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-green-800 mb-2">✓ Acceso</h3>
                <p className="text-green-700 text-sm">Conocer qué datos tenemos sobre ti</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-800 mb-2">✓ Rectificación</h3>
                <p className="text-blue-700 text-sm">Corregir datos inexactos o incompletos</p>
              </div>
              <div className="bg-red-50 p-4 rounded-lg">
                <h3 className="font-semibold text-red-800 mb-2">✓ Supresión</h3>
                <p className="text-red-700 text-sm">Solicitar la eliminación de tus datos</p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-semibold text-purple-800 mb-2">✓ Limitación</h3>
                <p className="text-purple-700 text-sm">Restringir el tratamiento de tus datos</p>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <h3 className="font-semibold text-yellow-800 mb-2">✓ Portabilidad</h3>
                <p className="text-yellow-700 text-sm">Recibir tus datos en formato estructurado</p>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg">
                <h3 className="font-semibold text-orange-800 mb-2">✓ Oposición</h3>
                <p className="text-orange-700 text-sm">Oponerte al tratamiento de tus datos</p>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-800 mb-2">¿Cómo ejercer tus derechos?</h3>
              <p className="text-gray-600 mb-2">
                Puedes ejercer tus derechos enviando un email a: <strong>privacidad@longevityanalytics.com</strong>
              </p>
              <p className="text-gray-600 text-sm">
                Incluye copia de tu DNI y especifica claramente el derecho que deseas ejercer. 
                Responderemos en un plazo máximo de 30 días.
              </p>
            </div>
          </section>

          {/* Medidas de Seguridad */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">8. Medidas de Seguridad</h2>
            <p className="mb-4">
              Implementamos medidas técnicas y organizativas apropiadas para proteger tus datos personales:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Medidas Técnicas</h3>
                <ul className="list-disc pl-6 space-y-1 text-gray-700">
                  <li>Cifrado de datos en tránsito y reposo</li>
                  <li>Sistemas de autenticación robustos</li>
                  <li>Firewalls y sistemas de detección de intrusiones</li>
                  <li>Copias de seguridad regulares</li>
                  <li>Actualizaciones de seguridad constantes</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Medidas Organizativas</h3>
                <ul className="list-disc pl-6 space-y-1 text-gray-700">
                  <li>Formación continua del personal</li>
                  <li>Acuerdos de confidencialidad</li>
                  <li>Control de acceso por roles</li>
                  <li>Auditorías de seguridad regulares</li>
                  <li>Procedimientos de respuesta a incidentes</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Cookies */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">9. Cookies y Tecnologías Similares</h2>
            <p className="mb-4">
              Utilizamos cookies y tecnologías similares para mejorar tu experiencia de navegación:
            </p>
            <div className="space-y-4">
              <div className="border-l-4 border-green-400 pl-4">
                <h3 className="font-semibold text-gray-800">Cookies Técnicas</h3>
                <p className="text-gray-600">Necesarias para el funcionamiento del sitio web (no requieren consentimiento)</p>
              </div>
              <div className="border-l-4 border-blue-400 pl-4">
                <h3 className="font-semibold text-gray-800">Cookies Analíticas</h3>
                <p className="text-gray-600">Para análisis estadísticos del uso del sitio web</p>
              </div>
              <div className="border-l-4 border-purple-400 pl-4">
                <h3 className="font-semibold text-gray-800">Cookies de Personalización</h3>
                <p className="text-gray-600">Para recordar tus preferencias y mejorar tu experiencia</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-gray-600">
              Puedes gestionar tus preferencias de cookies en la configuración de tu navegador o a través 
              de nuestro panel de configuración de cookies.
            </p>
          </section>

          {/* Menores */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">10. Menores de Edad</h2>
            <div className="bg-red-50 border-l-4 border-red-400 p-4">
              <p className="text-red-800">
                <strong>Importante:</strong> Nuestros servicios están dirigidos a personas mayores de 18 años. 
                Para menores de edad, se requiere autorización expresa de padres o tutores legales, 
                conforme al artículo 8 del RGPD y la normativa española aplicable.
              </p>
            </div>
          </section>

          {/* Reclamaciones */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">11. Derecho a Reclamación</h2>
            <p className="mb-4">
              Si consideras que el tratamiento de tus datos personales no se ajusta a la normativa, 
              tienes derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD):
            </p>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p><strong>Agencia Española de Protección de Datos</strong></p>
              <p>C/ Jorge Juan, 6 - 28001 Madrid</p>
              <p>Teléfono: 901 100 099 / 912 663 517</p>
              <p>Web: www.aepd.es</p>
            </div>
          </section>

          {/* Modificaciones */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">12. Modificaciones de la Política</h2>
            <p className="mb-4">
              Nos reservamos el derecho a modificar esta política de privacidad para adaptarla a cambios 
              normativos o en nuestros servicios. Te notificaremos cualquier cambio significativo por 
              email o mediante aviso destacado en nuestro sitio web.
            </p>
            <div className="bg-orange-50 border-l-4 border-orange-400 p-4">
              <p className="text-orange-800">
                <strong>Cambios en Servicios:</strong> Las modificaciones en paquetes de análisis o pruebas 
                que afecten al tratamiento de datos serán comunicadas previamente.
              </p>
            </div>
          </section>

          {/* Contacto */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">13. Contacto</h2>
            <p className="mb-4">
              Para cualquier consulta sobre esta política de privacidad o el tratamiento de tus datos:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p><strong>Responsable de Protección de Datos:</strong> dpo@longevityanalytics.com</p>
              <p><strong>Email general:</strong> privacidad@longevityanalytics.com</p>
              <p><strong>Teléfono:</strong> [Número de teléfono]</p>
              <p><strong>Dirección postal:</strong> [Dirección completa]</p>
            </div>
          </section>

          {/* Fecha de actualización */}
          <div className="border-t pt-8 mt-12">
            <p className="text-sm text-gray-500">
              <strong>Última actualización:</strong> {new Date().toLocaleDateString('es-ES', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
            <p className="text-sm text-gray-500 mt-2">
              <strong>Versión:</strong> 1.0
            </p>
          </div>
        </div>
      </div>
    </div>
  )
} 