import SupportLayout, { SupportSection } from '../components/SupportLayout'

export default function Privacy() {
  return (
    <SupportLayout
      badge="Legal"
      title="AVISO DE PRIVACIDAD"
      subtitle="Lion's Gym cumple con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP)."
    >
      <div className="max-w-3xl space-y-8">
        <div className="p-4 bg-lion-card border border-lion-border rounded-xl text-white/40 text-sm">
          Última actualización: 1 de mayo de 2026
        </div>

        <SupportSection title="1. RESPONSABLE DEL TRATAMIENTO">
          <p>Lion's Gym S.A. de C.V. (en adelante "Lion's Gym"), con domicilio en Av. Insurgentes Sur 1234, Colonia Del Valle, Ciudad de México, CP 03100, es responsable del tratamiento de sus datos personales.</p>
          <p>Para ejercer sus derechos ARCO o cualquier consulta relacionada con este aviso, contáctenos en: privacidad@lionsgym.mx</p>
        </SupportSection>

        <SupportSection title="2. DATOS PERSONALES QUE RECOPILAMOS">
          <p>Recopilamos los siguientes datos personales para las finalidades descritas en este aviso:</p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>Datos de identificación: nombre completo, correo electrónico, número de teléfono</li>
            <li>Datos de contacto: dirección de envío, estado y ciudad</li>
            <li>Datos de pago: procesados de forma segura por Stripe; Lion's Gym no almacena datos de tarjeta</li>
            <li>Datos de uso: historial de compras, preferencias de productos y membresías activas</li>
          </ul>
        </SupportSection>

        <SupportSection title="3. FINALIDADES DEL TRATAMIENTO">
          <p>Sus datos personales son utilizados para las siguientes finalidades primarias (necesarias para la relación comercial):</p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>Procesar y gestionar sus pedidos y membresías</li>
            <li>Enviar confirmaciones de compra y actualizaciones de envío</li>
            <li>Gestionar devoluciones y atención al cliente</li>
            <li>Cumplir con obligaciones legales y fiscales</li>
          </ul>
          <p className="mt-3">Finalidades secundarias (puede oponerse a ellas):</p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>Envío de boletines, promociones y novedades de Lion's Gym</li>
            <li>Encuestas de satisfacción y mejora del servicio</li>
          </ul>
        </SupportSection>

        <SupportSection title="4. DERECHOS ARCO">
          <p>Usted tiene derecho a Acceder, Rectificar, Cancelar u Oponerse al tratamiento de sus datos personales (derechos ARCO). Para ejercer estos derechos, envíe una solicitud a privacidad@lionsgym.mx indicando:</p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>Su nombre completo y correo electrónico registrado</li>
            <li>El derecho que desea ejercer y los datos a los que se refiere</li>
            <li>Copia de identificación oficial</li>
          </ul>
          <p className="mt-2">Responderemos a su solicitud en un plazo máximo de 20 días hábiles.</p>
        </SupportSection>

        <SupportSection title="5. TRANSFERENCIA DE DATOS">
          <p>Lion's Gym no vende ni transfiere sus datos personales a terceros, salvo en los siguientes casos necesarios para operar el servicio:</p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>Stripe Inc. — procesamiento seguro de pagos</li>
            <li>Paqueterías (Estafeta, FedEx, DHL) — entrega de pedidos</li>
            <li>Autoridades competentes cuando la ley lo requiera</li>
          </ul>
        </SupportSection>

        <SupportSection title="6. COOKIES Y TECNOLOGÍAS DE SEGUIMIENTO">
          <p>Este sitio web utiliza cookies técnicas necesarias para su funcionamiento (sesión, carrito de compras) y cookies analíticas para entender el comportamiento de navegación de forma anónima.</p>
          <p>Puede configurar su navegador para rechazar cookies, aunque esto puede afectar la funcionalidad del sitio.</p>
        </SupportSection>

        <SupportSection title="7. CAMBIOS AL AVISO DE PRIVACIDAD">
          <p>Lion's Gym se reserva el derecho de modificar este aviso en cualquier momento. Los cambios serán publicados en esta misma página con la fecha de actualización correspondiente. El uso continuado del sitio después de publicar los cambios implica su aceptación.</p>
        </SupportSection>

        <div className="text-xs text-white/30 pt-4 border-t border-lion-border">
          Este aviso de privacidad cumple con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) y su Reglamento.
        </div>
      </div>
    </SupportLayout>
  )
}
