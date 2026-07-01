import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";
import { format } from "date-fns";
import { es } from "date-fns/locale";

// Estilos del PDF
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
});

interface PagoReportPDFProps {
  eventoNombre: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  recaudacion: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  reservas: any[];
}

export const PagoReportPDF = ({
  eventoNombre,
  recaudacion,
  reservas,
}: PagoReportPDFProps) => {
  const fechaGeneracion = format(new Date(), "dd/MM/yyyy HH:mm", {
    locale: es,
  });

  // Calcular totales por método
  const efectivo =
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recaudacion?.por_metodo?.find((m: any) => m.metodo === "Efectivo")?.total ||
    0;
  const yape =
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recaudacion?.por_metodo?.find((m: any) => m.metodo === "Yape")?.total || 0;
  const transferencia =
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recaudacion?.por_metodo?.find((m: any) => m.metodo === "Transferencia")
      ?.total || 0;
  const tarjeta =
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recaudacion?.por_metodo?.find((m: any) => m.metodo === "Tarjeta")?.total ||
    0;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Encabezado */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>DOLUSA</Text>
            <Text style={styles.subtitle}>Reporte de Pagos</Text>
          </View>
          <View>
            <Text style={styles.subtitle}>{eventoNombre}</Text>
            <Text style={styles.subtitle}>Generado: {fechaGeneracion}</Text>
          </View>
        </View>

        {/* Resumen */}
        <Text style={styles.sectionTitle}>Resumen de Recaudación</Text>
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text>Total recaudado</Text>
            <Text>S/ {recaudacion?.total_recaudado?.toFixed(2) || "0.00"}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Total reservas</Text>
            <Text>{recaudacion?.total_reservas || 0}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Efectivo</Text>
            <Text>S/ {efectivo.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Yape</Text>
            <Text>S/ {yape.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Transferencia</Text>
            <Text>S/ {transferencia.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Tarjeta</Text>
            <Text>S/ {tarjeta.toFixed(2)}</Text>
          </View>
        </View>

        {/* Tabla de reservas con pago */}
        <Text style={styles.sectionTitle}>Reservas con pago registrado</Text>
        <View>
          {/* Cabecera de tabla */}
          <View style={[styles.row, styles.rowHeader]}>
            <Text style={styles.colLeft}>Cliente</Text>
            <Text style={styles.col}>Área</Text>
            <Text style={styles.col}>Personas</Text>
            <Text style={styles.col}>Estado</Text>
          </View>

          {/* Filas de datos */}
          {reservas && reservas.length > 0 ? (
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            reservas.map((r: any) => (
              <View style={styles.row} key={r.idReserva}>
                <Text style={styles.colLeft}>
                  {r.cliente?.nombre} {r.cliente?.apellido}
                </Text>
                <Text style={styles.col}>{r.area?.nombre || "-"}</Text>
                <Text style={styles.col}>{r.cantidadPersonas || 0}</Text>
                <Text style={styles.col}>
                  {r.estado?.nombre || "confirmada"}
                </Text>
              </View>
            ))
          ) : (
            <View style={styles.row}>
              <Text style={styles.colLeft}>No hay reservas con pago</Text>
            </View>
          )}
        </View>

        {/* Pie de página */}
        <View style={styles.footer}>
          <Text>
            Reporte generado desde el sistema de administración Dolusa
          </Text>
          <Text>
            © {new Date().getFullYear()} - Todos los derechos reservados
          </Text>
        </View>
      </Page>
    </Document>
  );
};
