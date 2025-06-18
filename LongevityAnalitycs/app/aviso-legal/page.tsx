import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Aviso Legal - Longevity Analytics',
  description: 'Información legal sobre Longevity Analytics, términos de uso y responsabilidades.',
}

export default function AvisoLegalPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white mb-4">Aviso Legal</h1>
          <p className="text-green-100 text-lg">
            Información legal y términos de uso de Longevity Analytics
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-lg max-w-none">
          
          {/* Identificación */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">1. Identificación de la Empresa</h2>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p><strong>Denominación social:</strong> Longevity Analytics S.L.</p>
              <p><strong>CIF:</strong> B-12345678</p>
              <p><strong>Domicilio social:</strong> [Dirección completa]</p>
              <p><strong>Teléfono:</strong> [Número de teléfono]</p>
              <p><strong>Email:</strong> info@longevityanalytics.com</p>
              <p><strong>Registro Mercantil:</strong> [Datos del registro]</p>
            </div>
          </section>

          {/* Objeto y Actividad */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">2. Objeto y Actividad</h2>
            <p className="mb-4">
              Longevity Analytics es una plataforma especializada en análisis de biomarcadores para la optimización 
              de la salud y longevidad. Ofrecemos servicios de análisis clínicos especializados, interpretación 
              de resultados y recomendaciones personalizadas basadas en evidencia científica.
            </p>
            <p className="mb-4">
              Nuestros servicios incluyen diferentes paquetes de análisis (Essential, Performance, Core, Advanced) 
              y add-ons especializados para proporcionar información detallada sobre el estado de salud y 
              biomarcadores de longevidad.
            </p>
            
            {/* Aviso sobre modificaciones */}
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 my-6">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-yellow-700">
                    <strong>Importante:</strong> Los precios, paquetes de análisis y pruebas disponibles pueden ser 
                    modificados en cualquier momento sin previo aviso. Los precios aplicables serán siempre los 
                    vigentes en el momento de la contratación del servicio.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Condiciones de Uso */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">3. Condiciones de Uso del Sitio Web</h2>
            <p className="mb-4">
              El acceso y uso de este sitio web implica la aceptación plena de las presentes condiciones. 
              Si no está de acuerdo con alguna de ellas, debe abstenerse de utilizar este sitio.
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>El usuario se compromete a hacer un uso adecuado de los contenidos y servicios</li>
              <li>Queda prohibido el uso del sitio web para fines ilícitos o no autorizados</li>
              <li>No se permite la reproducción, distribución o modificación de los contenidos sin autorización</li>
              <li>El usuario es responsable de mantener la confidencialidad de sus datos de acceso</li>
            </ul>
          </section>

          {/* Propiedad Intelectual */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">4. Propiedad Intelectual e Industrial</h2>
            <p className="mb-4">
              Todos los contenidos del sitio web, incluyendo textos, imágenes, gráficos, logotipos, iconos, 
              software y cualquier otro material, son propiedad de Longevity Analytics o de terceros que han 
              autorizado su uso.
            </p>
            <p className="mb-4">
              Queda prohibida la reproducción, distribución, comunicación pública, transformación o cualquier 
              otra actividad que pueda realizarse con los contenidos de este sitio web sin la autorización 
              expresa de Longevity Analytics.
            </p>
          </section>

          {/* Responsabilidades */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">5. Responsabilidades y Limitaciones</h2>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-4">5.1. Naturaleza de los Servicios</h3>
            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
              <p className="text-blue-800">
                <strong>Importante:</strong> Los análisis y recomendaciones proporcionados por Longevity Analytics 
                tienen carácter informativo y educativo. No constituyen diagnóstico médico ni sustituyen la 
                consulta con profesionales sanitarios cualificados.
              </p>
            </div>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-4">5.2. Limitaciones de Responsabilidad</h3>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>No garantizamos la disponibilidad continua del sitio web</li>
              <li>No nos responsabilizamos de interrupciones técnicas o errores del sistema</li>
              <li>Los resultados de los análisis deben interpretarse siempre en contexto clínico apropiado</li>
              <li>Recomendamos consultar con profesionales sanitarios antes de tomar decisiones médicas</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mb-4">5.3. Exactitud de la Información</h3>
            <p className="mb-4">
              Nos esforzamos por mantener la información actualizada y precisa, pero no garantizamos la 
              exactitud, completitud o actualidad de todos los contenidos. Los usuarios deben verificar 
              la información antes de tomar decisiones basadas en ella.
            </p>
          </section>

          {/* Modificaciones */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">6. Modificaciones</h2>
            <p className="mb-4">
              Longevity Analytics se reserva el derecho de modificar, en cualquier momento y sin previo aviso, 
              la presentación, configuración y contenidos del sitio web, así como las condiciones de acceso.
            </p>
            <div className="bg-orange-50 border-l-4 border-orange-400 p-4">
              <p className="text-orange-800">
                <strong>Modificaciones de Servicios:</strong> Los paquetes de análisis, pruebas incluidas, 
                precios y condiciones comerciales pueden ser modificados en cualquier momento. Las 
                modificaciones no afectarán a servicios ya contratados y pagados.
              </p>
            </div>
          </section>

          {/* Legislación Aplicable */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">7. Legislación Aplicable y Jurisdicción</h2>
            <p className="mb-4">
              Las presentes condiciones se rigen por la legislación española. Para la resolución de cualquier 
              controversia que pudiera derivarse del acceso o uso del sitio web, las partes se someten 
              expresamente a los Juzgados y Tribunales de [Ciudad], renunciando a cualquier otro fuero 
              que pudiera corresponderles.
            </p>
          </section>

          {/* Contacto */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">8. Contacto</h2>
            <p className="mb-4">
              Para cualquier consulta relacionada con este aviso legal, puede contactar con nosotros a través de:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p><strong>Email:</strong> legal@longevityanalytics.com</p>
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
          </div>
        </div>
      </div>
    </div>
  )
} 