import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { format } from "date-fns";
import { es } from "date-fns/locale";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 10,
    fontFamily: "Helvetica",
  },
  header: {
    marginBottom: 20,
    borderBottom: 1,
    paddingBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1a1a2e",
  },
  subtitle: {
    fontSize: 12,
    color: "#4a4a6a",
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    marginVertical: 12,
    color: "#2d2d44",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
    borderBottomStyle: "solid",
  },
  rowHeader: {
    backgroundColor: "#f0f0f5",
    fontWeight: "bold",
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  col: {
    flex: 1,
    textAlign: "center",
  },
  colLeft: {
    flex: 1,
    textAlign: "left",
  },
  colRight: {
    flex: 1,
    textAlign: "right",
  },
  summaryCard: {
    backgroundColor: "#f8f9fa",
    padding: 12,
    borderRadius: 4,
    marginVertical: 10,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  footer: {
    marginTop: 30,
    textAlign: "center",
    fontSize: 8,
    color: "#888",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    paddingTop: 10,
  },
  badge: {
    backgroundColor: "#e8f5e9",
    padding: 2,
    borderRadius: 4,
    fontSize: 8,
  },
  comprobanteBox: {
    backgroundColor: "#1a1a2e",
    padding: 10,
    borderRadius: 4,
    marginVertical: 10,
    alignItems: "center",
  },
  comprobanteText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});

interface PagoDetalleReportPDFProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  pago: any;
}

export const PagoDetalleReportPDF = ({ pago }: PagoDetalleReportPDFProps) => {
  const fechaGeneracion = format(new Date(), "dd/MM/yyyy HH:mm", {
    locale: es,
  });

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Encabezado */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>DOLUSA</Text>
            <Text style={styles.subtitle}>Comprobante de Pago</Text>
          </View>
          <View>
            <Text style={styles.subtitle}>N° {pago.comprobante}</Text>
            <Text style={styles.subtitle}>Generado: {fechaGeneracion}</Text>
          </View>
        </View>

        {/* Número de comprobante destacado */}
        <View style={styles.comprobanteBox}>
          <Text style={styles.comprobanteText}>
            COMPROBANTE: {pago.comprobante}
          </Text>
        </View>

        {/* Información del cliente */}
        <Text style={styles.sectionTitle}>Datos del cliente</Text>
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text>Nombre</Text>
            <Text>
              {pago.reserva?.cliente?.nombre} {pago.reserva?.cliente?.apellido}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>DNI</Text>
            <Text>{pago.reserva?.cliente?.dni}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Celular</Text>
            <Text>{pago.reserva?.cliente?.celular}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Email</Text>
            <Text>{pago.reserva?.cliente?.email}</Text>
          </View>
        </View>

        {/* Detalle del pago */}
        <Text style={styles.sectionTitle}>Detalle del pago</Text>
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text>Reserva</Text>
            <Text>#{pago.reserva?.idReserva}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Evento</Text>
            <Text>{pago.reserva?.evento?.nombre}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Área</Text>
            <Text>{pago.reserva?.area?.nombre}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Personas</Text>
            <Text>{pago.reserva?.cantidadPersonas}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Monto</Text>
            <Text style={{ fontWeight: "bold" }}>
              S/ {pago.monto?.toFixed(2) ?? "0.00"}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Método de pago</Text>
            <Text>{pago.metodo?.nombre}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Estado</Text>
            <Text>{pago.estadoPago}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Fecha de pago</Text>
            <Text>
              {pago.fechaPago
                ? format(new Date(pago.fechaPago), "dd/MM/yyyy HH:mm", {
                    locale: es,
                  })
                : "Sin fecha"}
            </Text>
          </View>
        </View>

        {/* Pie de página */}
        <View style={styles.footer}>
          <Text>
            Comprobante generado desde el sistema de administración Dolusa
          </Text>
          <Text>
            © {new Date().getFullYear()} - Todos los derechos reservados
          </Text>
        </View>
      </Page>
    </Document>
  );
};
