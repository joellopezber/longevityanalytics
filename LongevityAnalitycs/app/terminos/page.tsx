import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Términos y Condiciones - Longevity Analytics',
  description: 'Términos y condiciones de uso de los servicios de Longevity Analytics.',
}

export default function TerminosPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white mb-4">Términos y Condiciones</h1>
          <p className="text-purple-100 text-lg">
            Condiciones de uso de los servicios de Longevity Analytics
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-lg max-w-none">
          
          {/* Introducción */}
          <section className="mb-12">
            <div className="bg-purple-50 border-l-4 border-purple-400 p-6 mb-8">
              <h2 className="text-xl font-semibold text-purple-800 mb-2">Aceptación de Términos</h2>
              <p className="text-purple-700">
                Al utilizar nuestros servicios, aceptas estos términos y condiciones en su totalidad. 
                Si no estás de acuerdo con alguna parte, no debes utilizar nuestros servicios.
              </p>
            </div>
          </section>

          {/* Definiciones */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">1. Definiciones</h2>
            <div className="bg-gray-50 p-6 rounded-lg">
              <dl className="space-y-4">
                <div>
                  <dt className="font-semibold text-gray-800">Longevity Analytics:</dt>
                  <dd className="text-gray-600">Longevity Analytics S.L., empresa prestadora de servicios de análisis de biomarcadores.</dd>
                </div>
                <div>
                  <dt className="font-semibold text-gray-800">Usuario/Cliente:</dt>
                  <dd className="text-gray-600">Persona física que contrata nuestros servicios de análisis.</dd>
                </div>
                <div>
                  <dt className="font-semibold text-gray-800">Servicios:</dt>
                  <dd className="text-gray-600">Análisis de biomarcadores, interpretación de resultados y recomendaciones personalizadas.</dd>
                </div>
                <div>
                  <dt className="font-semibold text-gray-800">Plataforma:</dt>
                  <dd className="text-gray-600">Sitio web y aplicaciones donde se prestan los servicios.</dd>
                </div>
              </dl>
            </div>
          </section>

          {/* Servicios Ofrecidos */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">2. Servicios Ofrecidos</h2>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-4">2.1. Paquetes de Análisis</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="border border-gray-200 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-800">Essential</h4>
                <p className="text-gray-600 text-sm">Análisis básico de biomarcadores fundamentales</p>
              </div>
              <div className="border border-gray-200 p-4 rounded-lg">
                <h4 className="font-semibold text-green-800">Performance</h4>
                <p className="text-gray-600 text-sm">Optimización para deportistas y personas activas</p>
              </div>
              <div className="border border-gray-200 p-4 rounded-lg">
                <h4 className="font-semibold text-purple-800">Core</h4>
                <p className="text-gray-600 text-sm">Análisis integral para centros de longevidad</p>
              </div>
              <div className="border border-gray-200 p-4 rounded-lg">
                <h4 className="font-semibold text-red-800">Advanced</h4>
                <p className="text-gray-600 text-sm">El análisis más completo disponible</p>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-gray-800 mb-4">2.2. Add-ons Especializados</h3>
            <p className="mb-4">
              Ofrecemos análisis adicionales especializados que pueden complementar los paquetes principales, 
              incluyendo análisis hormonales, genéticos, cardiovasculares y de longevidad.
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
                    <strong>Modificaciones de Servicios:</strong> Los paquetes de análisis, pruebas incluidas, 
                    precios y condiciones pueden ser modificados en cualquier momento. Los cambios no afectarán 
                    a servicios ya contratados y pagados.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Proceso de Contratación */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">3. Proceso de Contratación</h2>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-4">3.1. Registro y Selección</h3>
            <ol className="list-decimal pl-6 mb-4 space-y-2">
              <li>Registro en la plataforma con datos personales veraces</li>
              <li>Selección del paquete de análisis y add-ons deseados</li>
              <li>Cumplimentación del cuestionario de salud</li>
              <li>Revisión y confirmación del pedido</li>
            </ol>

            <h3 className="text-xl font-semibold text-gray-800 mb-4">3.2. Pago y Confirmación</h3>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>El pago debe realizarse íntegramente antes de la prestación del servicio</li>
              <li>Aceptamos tarjetas de crédito/débito y transferencias bancarias</li>
              <li>La confirmación del pedido se envía por email tras el pago exitoso</li>
              <li>Los precios incluyen IVA y están expresados en euros</li>
            </ul>

            <div className="bg-orange-50 border-l-4 border-orange-400 p-4">
              <p className="text-orange-800">
                <strong>Precios Variables:</strong> Los precios pueden modificarse sin previo aviso. 
                El precio aplicable será el vigente en el momento de la contratación.
              </p>
            </div>
          </section>

          {/* Obligaciones del Usuario */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">4. Obligaciones del Usuario</h2>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-4">4.1. Información Veraz</h3>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Proporcionar información personal y de salud veraz y actualizada</li>
              <li>Notificar cualquier cambio relevante en su estado de salud</li>
              <li>Seguir las instrucciones de preparación para la toma de muestras</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mb-4">4.2. Uso Responsable</h3>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Utilizar los servicios únicamente para fines personales y legítimos</li>
              <li>No compartir credenciales de acceso con terceros</li>
              <li>Respetar los derechos de propiedad intelectual</li>
              <li>No realizar actividades que puedan dañar la plataforma o servicios</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mb-4">4.3. Confidencialidad</h3>
            <p className="mb-4">
              El usuario se compromete a mantener la confidencialidad de sus credenciales de acceso 
              y a notificar inmediatamente cualquier uso no autorizado de su cuenta.
            </p>
          </section>

          {/* Obligaciones de Longevity Analytics */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">5. Nuestras Obligaciones</h2>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-4">5.1. Prestación del Servicio</h3>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Procesar las muestras en laboratorios certificados</li>
              <li>Entregar resultados en los plazos establecidos (generalmente 7-14 días laborables)</li>
              <li>Proporcionar interpretación personalizada de resultados</li>
              <li>Mantener la confidencialidad y seguridad de los datos</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mb-4">5.2. Calidad y Precisión</h3>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Utilizar laboratorios con certificaciones de calidad</li>
              <li>Seguir protocolos estandarizados de análisis</li>
              <li>Proporcionar información basada en evidencia científica</li>
              <li>Ofrecer soporte técnico y atención al cliente</li>
            </ul>
          </section>

          {/* Limitaciones y Exclusiones */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">6. Limitaciones y Exclusiones</h2>
            
            <div className="bg-red-50 border-l-4 border-red-400 p-6 mb-6">
              <h3 className="text-lg font-semibold text-red-800 mb-2">Importante: Naturaleza de los Servicios</h3>
              <p className="text-red-700">
                Nuestros análisis y recomendaciones tienen carácter <strong>informativo y educativo</strong>. 
                NO constituyen diagnóstico médico, tratamiento o consejo médico profesional.
              </p>
            </div>

            <h3 className="text-xl font-semibold text-gray-800 mb-4">6.1. Limitaciones de Responsabilidad</h3>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>No garantizamos resultados específicos de salud o bienestar</li>
              <li>Los resultados pueden variar según factores individuales</li>
              <li>No sustituimos la consulta con profesionales sanitarios</li>
              <li>No nos responsabilizamos de decisiones tomadas basándose únicamente en nuestros informes</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mb-4">6.2. Exclusiones</h3>
            <p className="mb-4">No seremos responsables de:</p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Daños derivados del uso inadecuado de la información proporcionada</li>
              <li>Interrupciones del servicio por causas de fuerza mayor</li>
              <li>Errores en la información proporcionada por el usuario</li>
              <li>Problemas técnicos de terceros (laboratorios, proveedores de internet, etc.)</li>
            </ul>
          </section>

          {/* Política de Devoluciones */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">7. Política de Devoluciones y Cancelaciones</h2>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-4">7.1. Derecho de Desistimiento</h3>
            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4">
              <p className="text-blue-800">
                Tienes derecho a desistir del contrato en un plazo de <strong>14 días naturales</strong> 
                desde la contratación, siempre que no se haya iniciado la prestación del servicio 
                (extracción de muestras).
              </p>
            </div>

            <h3 className="text-xl font-semibold text-gray-800 mb-4">7.2. Cancelaciones</h3>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li><strong>Antes de la extracción:</strong> Reembolso del 100% del importe pagado</li>
              <li><strong>Después de la extracción:</strong> No procede reembolso (servicio iniciado)</li>
              <li><strong>Muestras no válidas:</strong> Repetición gratuita o reembolso completo</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mb-4">7.3. Proceso de Devolución</h3>
            <ol className="list-decimal pl-6 mb-4 space-y-2">
              <li>Solicitud por email a: devoluciones@longevityanalytics.com</li>
              <li>Indicar número de pedido y motivo de la devolución</li>
              <li>Confirmación y procesamiento en 5-7 días laborables</li>
              <li>Reembolso en el mismo método de pago original</li>
            </ol>
          </section>

          {/* Propiedad Intelectual */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">8. Propiedad Intelectual</h2>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-4">8.1. Contenidos Protegidos</h3>
            <p className="mb-4">
              Todos los contenidos de la plataforma (textos, imágenes, algoritmos, software, diseños) 
              están protegidos por derechos de propiedad intelectual e industrial.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mb-4">8.2. Uso Permitido</h3>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Los informes personalizados pueden ser utilizados para uso personal</li>
              <li>Está permitido compartir resultados con profesionales sanitarios</li>
              <li>No está permitida la reproducción comercial de contenidos</li>
              <li>Prohibida la ingeniería inversa de algoritmos o software</li>
            </ul>
          </section>

          {/* Confidencialidad */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">9. Confidencialidad y Protección de Datos</h2>
            <p className="mb-4">
              El tratamiento de datos personales se rige por nuestra Política de Privacidad, 
              que forma parte integral de estos términos y condiciones.
            </p>
            <div className="bg-green-50 border-l-4 border-green-400 p-4">
              <p className="text-green-800">
                <strong>Compromiso:</strong> Garantizamos la máxima confidencialidad de tus datos de salud 
                y cumplimiento estricto del RGPD y normativa sanitaria aplicable.
              </p>
            </div>
          </section>

          {/* Modificaciones */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">10. Modificaciones de los Términos</h2>
            <p className="mb-4">
              Nos reservamos el derecho a modificar estos términos y condiciones en cualquier momento. 
              Las modificaciones entrarán en vigor tras su publicación en la plataforma.
            </p>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
              <p className="text-yellow-800">
                <strong>Notificación:</strong> Te notificaremos cambios significativos por email. 
                El uso continuado de los servicios implica aceptación de las modificaciones.
              </p>
            </div>
          </section>

          {/* Fuerza Mayor */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">11. Fuerza Mayor</h2>
            <p className="mb-4">
              No seremos responsables del incumplimiento de obligaciones debido a circunstancias 
              de fuerza mayor, incluyendo:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Desastres naturales, pandemias, guerras</li>
              <li>Fallos en infraestructuras críticas</li>
              <li>Cambios normativos que impidan la prestación del servicio</li>
              <li>Huelgas o conflictos laborales de terceros</li>
            </ul>
          </section>

          {/* Resolución de Conflictos */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">12. Resolución de Conflictos</h2>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-4">12.1. Mediación</h3>
            <p className="mb-4">
              En caso de controversia, las partes se comprometen a intentar resolver el conflicto 
              mediante mediación antes de acudir a los tribunales.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mb-4">12.2. Jurisdicción</h3>
            <p className="mb-4">
              Para cualquier controversia que no pueda resolverse por mediación, las partes se someten 
              a los Juzgados y Tribunales de [Ciudad], renunciando a cualquier otro fuero.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mb-4">12.3. Legislación Aplicable</h3>
            <p className="mb-4">
              Estos términos se rigen por la legislación española, especialmente:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-1">
              <li>Ley General para la Defensa de los Consumidores y Usuarios</li>
              <li>Ley de Servicios de la Sociedad de la Información</li>
              <li>Reglamento General de Protección de Datos (RGPD)</li>
              <li>Normativa sanitaria aplicable</li>
            </ul>
          </section>

          {/* Contacto */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">13. Contacto</h2>
            <p className="mb-4">
              Para cualquier consulta sobre estos términos y condiciones:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p><strong>Email:</strong> legal@longevityanalytics.com</p>
              <p><strong>Atención al Cliente:</strong> soporte@longevityanalytics.com</p>
              <p><strong>Teléfono:</strong> [Número de teléfono]</p>
              <p><strong>Dirección:</strong> [Dirección completa]</p>
              <p><strong>Horario de atención:</strong> Lunes a Viernes, 9:00 - 18:00h</p>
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