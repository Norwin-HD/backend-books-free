import React, { useEffect, useState } from 'react';
import { ApiClient, useNotice } from 'adminjs';
import {
  Badge,
  Box,
  H2,
  H5,
  Illustration,
  Loader,
  MessageBox,
  Text,
} from '@adminjs/design-system';

type DashboardResponse = {
  metrics: {
    totalBooks: number;
    availableBooks: number;
    totalAuthors: number;
    totalGenres: number;
    availabilityRate: number;
  };
  popularGenres: Array<{
    name: string;
    booksCount: number;
  }>;
  recentBooks: Array<{
    id: string;
    title: string;
    publishedDate: string;
    status: string;
    author: string;
    genres: string[];
  }>;
  generatedAt: string;
};

const api = new ApiClient();

const formatNumber = (value: number) =>
  new Intl.NumberFormat('es-ES').format(value);

const formatDate = (value: string) =>
  new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(value));

const getStatusLabel = (status: string) => {
  if (status === 'available') {
    return 'Disponible';
  }

  return 'Inactivo';
};

const getStatusVariant = (status: string) => {
  if (status === 'available') {
    return 'success';
  }

  return 'secondary';
};

const Dashboard = () => {
  const sendNotice = useNotice();
  const [data, setData] = useState<DashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let mounted = true;

    const loadDashboard = async () => {
      try {
        const response = await api.getDashboard<DashboardResponse>();

        if (!mounted) {
          return;
        }

        setData(response.data);
        setHasError(false);
      } catch {
        if (!mounted) {
          return;
        }

        setHasError(true);
        sendNotice({
          message: 'No fue posible cargar los indicadores del dashboard.',
          type: 'error',
        });
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    void loadDashboard();

    return () => {
      mounted = false;
    };
  }, [sendNotice]);

  if (loading) {
    return (
      <Box flex justifyContent="center" alignItems="center" height="60vh">
        <Loader />
      </Box>
    );
  }

  if (hasError || !data) {
    return (
      <Box p={['lg', 'xl']}>
        <MessageBox
          variant="danger"
          message="No se pudieron obtener los datos del panel administrativo."
        />
      </Box>
    );
  }

  const statCards = [
    {
      label: 'Libros registrados',
      value: formatNumber(data.metrics.totalBooks),
      detail: `${formatNumber(data.metrics.availableBooks)} disponibles en catalogo`,
    },
    {
      label: 'Autores catalogados',
      value: formatNumber(data.metrics.totalAuthors),
      detail: 'Base activa de autores registrados',
    },
    {
      label: 'Generos organizados',
      value: formatNumber(data.metrics.totalGenres),
      detail: 'Clasificacion actual del acervo',
    },
    {
      label: 'Disponibilidad general',
      value: `${data.metrics.availabilityRate}%`,
      detail: 'Relacion entre stock y disponibilidad',
    },
  ];

  const maxGenreCount = data.popularGenres[0]?.booksCount ?? 1;

  return (
    <Box minHeight="100vh" p={['default', 'xl']} bg="bg">
      <Box maxWidth={1280} mx="auto" display="grid" style={{ gap: '24px' }}>
        <Box
          variant="container"
          p={['xl', 'xxl']}
          border="1px solid"
          borderColor="border"
          style={{
            borderRadius: '18px',
            boxShadow: '0 12px 32px rgba(23, 42, 63, 0.08)',
          }}
        >
          <Box
            display="flex"
            flexWrap="wrap"
            justifyContent="space-between"
            alignItems="center"
            style={{ gap: '16px' }}
          >
            <Box maxWidth={760}>
              <Badge outline>Biblioteca administrativa</Badge>
              <H2 mt="lg" mb="sm">
                Dashboard operativo del catalogo
              </H2>
              <Text color="grey80" style={{ lineHeight: 1.7 }}>
                Vista ejecutiva del fondo bibliografico con inventario real,
                cobertura disponible, generos con mayor presencia y titulos mas
                recientes cargados al sistema.
              </Text>
            </Box>

            <Box textAlign="right" minWidth={220}>
              <Box display="flex" justifyContent="flex-end" mb="md">
                <Illustration
                  variant="DocumentSearch"
                  width={120}
                  height={84}
                />
              </Box>
              <Text fontWeight="bold" color="grey100">
                Actualizado
              </Text>
              <Text color="grey60">{formatDate(data.generatedAt)}</Text>
            </Box>
          </Box>

          <Box
            mt="xl"
            display="grid"
            style={{
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '14px',
            }}
          >
            {statCards.map((card) => (
              <Box
                key={card.label}
                variant="container"
                p="lg"
                border="1px solid"
                borderColor="border"
                style={{
                  borderRadius: '14px',
                }}
              >
                <Text color="grey60" style={{ marginBottom: '8px' }}>
                  {card.label}
                </Text>
                <H2 my="0">{card.value}</H2>
                <Text mt="sm" color="grey80">
                  {card.detail}
                </Text>
              </Box>
            ))}
          </Box>
        </Box>

        <Box
          display="grid"
          style={{
            gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 0.9fr)',
            gap: '24px',
          }}
        >
          <Box
            variant="container"
            p={['lg', 'xl']}
            border="1px solid"
            borderColor="border"
            style={{
              borderRadius: '16px',
            }}
          >
            <H5 mb="lg">Generos con mayor representacion</H5>

            <Box display="grid" style={{ gap: '12px' }}>
              {data.popularGenres.map((genre) => {
                const width = maxGenreCount
                  ? (genre.booksCount / maxGenreCount) * 100
                  : 0;

                return (
                  <Box
                    key={genre.name}
                    p="lg"
                    border="1px solid"
                    borderColor="border"
                    bg="filterBg"
                    style={{
                      borderRadius: '12px',
                    }}
                  >
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                      mb="sm"
                      style={{ gap: '12px' }}
                    >
                      <Text fontWeight="bold" color="grey100">
                        {genre.name}
                      </Text>
                      <Badge outline>
                        {formatNumber(genre.booksCount)} titulos
                      </Badge>
                    </Box>

                    <Box
                      aria-hidden="true"
                      style={{
                        height: '9px',
                        borderRadius: '999px',
                        background: '#EAF0F5',
                        overflow: 'hidden',
                      }}
                    >
                      <Box
                        bg="primary100"
                        style={{
                          height: '100%',
                          width: `${width}%`,
                          borderRadius: '999px',
                        }}
                      />
                    </Box>
                  </Box>
                );
              })}

              {!data.popularGenres.length && (
                <MessageBox
                  variant="info"
                  message="Aun no hay generos con libros asociados para mostrar estadisticas."
                />
              )}
            </Box>
          </Box>

          <Box
            variant="container"
            p={['lg', 'xl']}
            border="1px solid"
            borderColor="border"
            style={{
              borderRadius: '16px',
            }}
          >
            <H5 mb="lg">Titulos recientes del catalogo</H5>

            <Box display="grid" style={{ gap: '12px' }}>
              {data.recentBooks.map((book) => (
                <Box
                  key={book.id}
                  p="lg"
                  border="1px solid"
                  borderColor="border"
                  bg="container"
                  style={{
                    borderRadius: '12px',
                  }}
                >
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="flex-start"
                    style={{ gap: '12px' }}
                  >
                    <Box>
                      <Text fontWeight="bold" color="grey100">
                        {book.title}
                      </Text>
                      <Text mt="xs" color="grey80">
                        {book.author}
                      </Text>
                      <Text mt="xs" color="grey60">
                        {formatDate(book.publishedDate)}
                      </Text>
                    </Box>
                    <Badge variant={getStatusVariant(book.status)}>
                      {getStatusLabel(book.status)}
                    </Badge>
                  </Box>

                  <Text mt="md" color="grey80" style={{ lineHeight: 1.6 }}>
                    {book.genres.length
                      ? book.genres.join(' • ')
                      : 'Sin genero asignado'}
                  </Text>
                </Box>
              ))}

              {!data.recentBooks.length && (
                <MessageBox
                  variant="info"
                  message="No hay libros registrados todavia en el catalogo."
                />
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard;
