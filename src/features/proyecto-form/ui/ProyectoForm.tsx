// src/features/proyecto-form/ui/ProyectoForm.tsx
import type {
  CreateProyectoDto,
  EstadoProyecto,
} from '@entities/proyecto-tesis/model/types';
import DateTimePicker from '@react-native-community/datetimepicker';
import { COLORS } from '@shared/config/theme';
import { AnimatedButton, AnimatedInput } from '@shared/ui/animation/AnimatedInput';
import * as DocumentPicker from 'expo-document-picker';
import React, { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  ActivityIndicator,
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const ESTADOS: EstadoProyecto[] = ["En Progreso", "Completado", "Suspendido"];
const NAME_WITHOUT_NUMBERS = /^[^\d]+$/;

interface Props {
  title: string;
  subtitle: string;
  submitLabel: string;
  defaultValues: CreateProyectoDto;
  onSubmit: (values: CreateProyectoDto, document?: SelectedDocument) => Promise<void>;
  onDeleteDocument?: () => Promise<void>;
}

export interface SelectedDocument {
  uri: string;
  name: string;
  mimeType?: string;
}

type FieldName = keyof CreateProyectoDto;

type TextFieldProps = {
  control: ReturnType<typeof useForm<CreateProyectoDto>>["control"];
  name: FieldName;
  label: string;
  placeholder: string;
  rules?: Parameters<typeof Controller<CreateProyectoDto>>[0]["rules"];
  multiline?: boolean;
  keyboardType?: "default" | "url";
};

function formatDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function parseDate(value?: string) {
  if (!value) return new Date();

  const [year, month, day] = value.split("-").map(Number);

  if (!year || !month || !day) return new Date();

  return new Date(year, month - 1, day);
}

function isValidDate(value?: string) {
  if (!value) return false;

  const parsed = parseDate(value);

  return formatDate(parsed) === value;
}

function TextField({
  control,
  name,
  label,
  placeholder,
  rules,
  multiline = false,
  keyboardType = 'default',
}: TextFieldProps) {
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
        <View style={styles.campoContenedor}>
          <AnimatedInput
            label={label}
            placeholder={placeholder}
            value={String(value ?? '')}
            onBlur={onBlur}
            onChangeText={onChange}
            multiline={multiline}
            numberOfLines={multiline ? 3 : 1}
            keyboardType={keyboardType}
            autoCapitalize={name === 'repositorio_github' ? 'none' : 'sentences'}
            error={!!error?.message}
            errorText={error?.message}
            style={[styles.input, multiline && styles.inputMultiline]}
          />
        </View>
      )}
    />
  );
}

export function ProyectoForm({
  title,
  subtitle,
  submitLabel,
  defaultValues,
  onSubmit,
  onDeleteDocument,
}: Props) {
  const [visibleDatePicker, setVisibleDatePicker] = useState<"fecha_inicio" | "fecha_fin" | null>(null);
  const [document, setDocument] = useState<SelectedDocument | undefined>();
  const {
    control,
    handleSubmit,
    setValue,
    watch,
    trigger,
    formState: { errors, isSubmitting, isValid },
  } = useForm<CreateProyectoDto>({
    defaultValues,
    mode: "onChange",
  });
  const fechaInicio = watch("fecha_inicio");
  const estado = watch("estado");

  useEffect(() => {
    void trigger();
  }, [trigger]);

  const seleccionarFecha = (field: "fecha_inicio" | "fecha_fin", date?: Date) => {
    if (!date) {
      setVisibleDatePicker(null);
      return;
    }

    setValue(field, formatDate(date), {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });

    if (field === "fecha_inicio") {
      void trigger("fecha_fin");
    }

    if (Platform.OS !== "ios") {
      setVisibleDatePicker(null);
    }
  };

  const seleccionarDocumento = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: "application/pdf",
      copyToCacheDirectory: true,
      multiple: false,
    });

    if (result.canceled) return;

    const asset = result.assets[0];
    setDocument({
      uri: asset.uri,
      name: asset.name,
      mimeType: asset.mimeType,
    });
  };

  const handleEliminarDocumento = async () => {
    Alert.alert(
      "Confirmar Eliminación",
      "¿Estás seguro de que deseas eliminar este PDF? Esta acción no se puede deshacer.",
      [
        {
          text: "Cancelar",
          style: "cancel"
        },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: async () => {
            if (onDeleteDocument) {
              try {
                await onDeleteDocument();
                setValue("documento_url", "");
                setValue("documento_path", "");
                setValue("documento_nombre", "");
              } catch (error) {
                console.error("Error al eliminar documento:", error);
                Alert.alert("Error", "No se pudo eliminar el documento. Intenta nuevamente.");
              }
            }
            setDocument(undefined);
          }
        }
      ]
    );
  };

  const submitForm = (values: CreateProyectoDto) => onSubmit(values, document);

  return (
    <ScrollView
      style={styles.contenedor}
      contentContainerStyle={styles.scroll}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.titulo}>{title}</Text>
      <Text style={styles.subtitulo}>{subtitle}</Text>

      <TextField
        control={control}
        name="titulo"
        label="Titulo del Proyecto *"
        placeholder="Ej: Sistema de gestion de inventarios para PYMES"
        rules={{ required: "El titulo es obligatorio" }}
      />
      <TextField
        control={control}
        name="descripcion"
        label="Descripcion"
        placeholder="Describe brevemente el objetivo del proyecto..."
        multiline
      />
      <TextField
        control={control}
        name="autores"
        label="Autores * (separa con comas)"
        placeholder="Ej: Ana Torres, Luis Perez"
        rules={{
          required: "Ingresa al menos un autor",
          pattern: {
            value: NAME_WITHOUT_NUMBERS,
            message: "Los nombres no deben contener numeros",
          },
        }}
      />
      <TextField
        control={control}
        name="tutor_docente"
        label="Tutor Docente *"
        placeholder="Ej: Ing. Juan Carlos Gonzalez Msc."
        rules={{
          required: "El tutor docente es obligatorio",
          pattern: {
            value: NAME_WITHOUT_NUMBERS,
            message: "El nombre del tutor no debe contener numeros",
          },
        }}
      />
      <TextField
        control={control}
        name="tecnologias_utilizadas"
        label="Tecnologias Utilizadas * (separa con comas)"
        placeholder="Ej: React Native, Node.js, PostgreSQL, AWS"
        rules={{ required: "Especifica las tecnologias" }}
      />

      <Controller
        control={control}
        name="fecha_inicio"
        rules={{
          required: "La fecha de inicio es obligatoria",
          validate: (value) => isValidDate(value) || "Selecciona una fecha valida",
        }}
        render={({ field: { value }, fieldState: { error } }) => (
          <View style={styles.campoContenedor}>
            <Text style={styles.etiqueta}>Fecha de Inicio *</Text>
            <TouchableOpacity
              style={[styles.input, styles.fechaBoton, error ? styles.inputError : null]}
              onPress={() => setVisibleDatePicker("fecha_inicio")}
            >
              <Text style={value ? styles.fechaTexto : styles.fechaPlaceholder}>
                {value || "Seleccionar fecha"}
              </Text>
            </TouchableOpacity>
            {visibleDatePicker === "fecha_inicio" ? (
              <DateTimePicker
                value={parseDate(value)}
                mode="date"
                display={Platform.OS === "ios" ? "spinner" : "default"}
                themeVariant="light"
                textColor="#1A1A1A"
                onChange={(_, date) => seleccionarFecha("fecha_inicio", date)}
              />
            ) : null}
            {error?.message ? <Text style={styles.textoError}>{error.message}</Text> : null}
          </View>
        )}
      />

      <Controller
        control={control}
        name="fecha_fin"
        rules={{
          validate: (value) => {
            if (!value) return true;
            if (!isValidDate(value)) return "Selecciona una fecha valida";
            if (fechaInicio && value < fechaInicio) {
              return "La fecha de fin no puede ser anterior al inicio";
            }

            return true;
          },
        }}
        render={({ field: { value }, fieldState: { error } }) => (
          <View style={styles.campoContenedor}>
            <Text style={styles.etiqueta}>Fecha de Fin</Text>
            <View style={styles.fechaFila}>
              <TouchableOpacity
                style={[styles.input, styles.fechaBoton, styles.fechaInput, error ? styles.inputError : null]}
                onPress={() => setVisibleDatePicker("fecha_fin")}
              >
                <Text style={value ? styles.fechaTexto : styles.fechaPlaceholder}>
                  {value || "Sin fecha de fin"}
                </Text>
              </TouchableOpacity>
              {value ? (
                <TouchableOpacity
                  style={styles.limpiarFechaBoton}
                  onPress={() => {
                    setValue("fecha_fin", "", {
                      shouldDirty: true,
                      shouldTouch: true,
                      shouldValidate: true,
                    });
                  }}
                >
                  <Text style={styles.limpiarFechaTexto}>Limpiar</Text>
                </TouchableOpacity>
              ) : null}
            </View>
            {visibleDatePicker === "fecha_fin" ? (
              <DateTimePicker
                value={parseDate(value || fechaInicio)}
                mode="date"
                display={Platform.OS === "ios" ? "spinner" : "default"}
                themeVariant="light"
                textColor="#1A1A1A"
                minimumDate={fechaInicio ? parseDate(fechaInicio) : undefined}
                onChange={(_, date) => seleccionarFecha("fecha_fin", date)}
              />
            ) : null}
            {error?.message ? <Text style={styles.textoError}>{error.message}</Text> : null}
          </View>
        )}
      />

      <TextField
        control={control}
        name="repositorio_github"
        label="Repositorio GitHub"
        placeholder="https://github.com/usuario/repositorio"
        keyboardType="url"
        rules={{
          pattern: {
            value: /^https?:\/\/.+/,
            message: "Debe ser una URL valida",
          },
        }}
      />

      <View style={styles.campoContenedor}>
        <Text style={styles.etiqueta}>Documento PDF</Text>
        <TouchableOpacity style={styles.documentoBoton} onPress={seleccionarDocumento}>
          <Text style={styles.documentoBotonTexto}>
            {document ? "Cambiar documento" : "Seleccionar PDF"}
          </Text>
        </TouchableOpacity>
        {document ? (
          <View style={styles.documentoFila}>
            <Text style={[styles.documentoNombre, { flex: 1 }]}>{document.name}</Text>
            <TouchableOpacity
              style={styles.limpiarDocumentoBoton}
              onPress={() => setDocument(undefined)}
            >
              <Text style={styles.limpiarDocumentoTexto}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        ) : defaultValues.documento_nombre ? (
          <View style={styles.documentoFila}>
            <Text style={[styles.documentoNombre, { flex: 1 }]}>{defaultValues.documento_nombre}</Text>
            <TouchableOpacity
              style={styles.limpiarDocumentoBoton}
              onPress={handleEliminarDocumento}
            >
              <Text style={styles.limpiarDocumentoTexto}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <Text style={styles.documentoNombre}>
            Ningun documento seleccionado
          </Text>
        )}
      </View>

      <View style={styles.campoContenedor}>
        <Text style={styles.etiqueta}>Estado del Proyecto</Text>
        <View style={styles.estadoContenedor}>
          {ESTADOS.map((est) => (
            <TouchableOpacity
              key={est}
              style={[styles.estadoBoton, estado === est && styles.estadoBotonActivo]}
              onPress={() => {
                setValue("estado", est, {
                  shouldDirty: true,
                  shouldTouch: true,
                  shouldValidate: true,
                });
              }}
            >
              <Text style={[styles.estadoTexto, estado === est && styles.estadoTextoActivo]}>
                {est}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {errors.root?.message ? <Text style={styles.textoError}>{errors.root.message}</Text> : null}

      <AnimatedButton
        style={[styles.botonGuardar, (!isValid || isSubmitting) && styles.botonDeshabilitado]}
        onPress={handleSubmit(submitForm)}
        disabled={!isValid || isSubmitting}
      >
        {isSubmitting ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.botonTexto}>{submitLabel}</Text>
        )}
      </AnimatedButton>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: 20, paddingBottom: 40 },
  titulo: { fontSize: 22, fontWeight: "800", color: COLORS.navy, marginBottom: 4 },
  subtitulo: { fontSize: 13, color: COLORS.muted, marginBottom: 24 },
  campoContenedor: { marginBottom: 16 },
  etiqueta: { fontSize: 13, fontWeight: "700", color: COLORS.navy, marginBottom: 6 },
  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === "ios" ? 12 : 10,
    fontSize: 15,
    color: COLORS.text,
  },
  inputMultiline: { height: 80, textAlignVertical: "top", paddingTop: 10 },
  inputError: { borderColor: COLORS.red, borderWidth: 1.5 },
  textoError: { color: COLORS.red, fontSize: 12, marginTop: 4 },
  fechaFila: { flexDirection: "row", gap: 10, alignItems: "center" },
  fechaInput: { flex: 1 },
  fechaBoton: { justifyContent: "center", minHeight: 44 },
  fechaTexto: { color: COLORS.text, fontSize: 15 },
  fechaPlaceholder: { color: COLORS.muted, fontSize: 15 },
  limpiarFechaBoton: {
    backgroundColor: COLORS.blueSoft,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  limpiarFechaTexto: { color: COLORS.blue, fontSize: 13, fontWeight: "700" },
  documentoBoton: {
    backgroundColor: COLORS.goldSoft,
    borderColor: COLORS.gold,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    alignItems: "center",
  },
  documentoBotonTexto: { color: COLORS.navyDark, fontSize: 14, fontWeight: "800" },
  documentoNombre: { color: COLORS.muted, fontSize: 13, marginTop: 7 },
  documentoFila: { flexDirection: "row", gap: 10, alignItems: "center", marginTop: 7 },
  limpiarDocumentoBoton: {
    backgroundColor: COLORS.redSoft,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  limpiarDocumentoTexto: { color: COLORS.red, fontSize: 13, fontWeight: "700" },
  estadoContenedor: { flexDirection: "row", gap: 10 },
  estadoBoton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    alignItems: "center",
  },
  estadoBotonActivo: { backgroundColor: COLORS.blue, borderColor: COLORS.blue },
  estadoTexto: { fontSize: 13, color: COLORS.muted },
  estadoTextoActivo: { color: COLORS.surface, fontWeight: "700" },
  botonGuardar: {
    backgroundColor: COLORS.navy,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 10,
  },
  botonDeshabilitado: { opacity: 0.6 },
  botonTexto: { color: COLORS.surface, fontSize: 16, fontWeight: "700" },
});
