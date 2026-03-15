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

    loadDashboard();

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
    <Box
      minHeight="100vh"
      p={['default', 'xl']}
      style={{
        background:
          'radial-gradient(circle at 10% 0%, #f4f1eb 0, transparent 30%), radial-gradient(circle at 100% 100%, #e7e0d6 0, transparent 28%), #f8f6f2',
      }}
    >
      <Box maxWidth={1280} mx="auto" display="grid" style={{ gap: '24px' }}>
        <Box
          variant="container"
          p={['xl', 'xxl']}
          style={{
            border: '1px solid #d9d2c7',
            borderRadius: '22px',
            background: 'linear-gradient(135deg, #f3eee7 0%, #ebe5dc 100%)',
            boxShadow: '0 16px 40px rgba(48, 43, 37, 0.08)',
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
              <Badge
                outline
                style={{ letterSpacing: '0.08em', textTransform: 'uppercase' }}
              >
                Biblioteca administrativa
              </Badge>
              <H2 mt="lg" mb="sm" style={{ color: '#2a2723', fontWeight: 700 }}>
                Dashboard operativo del catalogo
              </H2>
              <Text
                style={{ color: '#666159', lineHeight: 1.7, fontSize: '15px' }}
              >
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
              <Text fontWeight="bold" style={{ color: '#4e463c' }}>
                Actualizado
              </Text>
              <Text style={{ color: '#6f685e' }}>
                {formatDate(data.generatedAt)}
              </Text>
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
                style={{
                  borderRadius: '16px',
                  border: '1px solid #d8d1c5',
                  background: 'rgba(255, 255, 255, 0.76)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <Text
                  style={{
                    color: '#70695f',
                    fontSize: '13px',
                    marginBottom: '8px',
                  }}
                >
                  {card.label}
                </Text>
                <H2 my="0" style={{ color: '#2c2925', fontSize: '28px' }}>
                  {card.value}
                </H2>
                <Text mt="sm" style={{ color: '#5e685e', fontSize: '13px' }}>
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
            style={{
              borderRadius: '20px',
              border: '1px solid #ddd5ca',
              background: '#fcfbf8',
            }}
          >
            <H5 mb="lg" style={{ color: '#2d2924' }}>
              Generos con mayor representacion
            </H5>

            <Box display="grid" style={{ gap: '12px' }}>
              {data.popularGenres.map((genre) => {
                const width = maxGenreCount
                  ? (genre.booksCount / maxGenreCount) * 100
                  : 0;

                return (
                  <Box
                    key={genre.name}
                    p="lg"
                    style={{
                      borderRadius: '14px',
                      border: '1px solid #e1d9cf',
                      background: '#f3efe8',
                    }}
                  >
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                      mb="sm"
                      style={{ gap: '12px' }}
                    >
                      <Text fontWeight="bold" style={{ color: '#2e2a25' }}>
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
                        background: '#ddd4c7',
                        overflow: 'hidden',
                      }}
                    >
                      <Box
                        style={{
                          height: '100%',
                          width: `${width}%`,
                          borderRadius: '999px',
                          background:
                            'linear-gradient(90deg, #7a6b57 0%, #534637 100%)',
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
            style={{
              borderRadius: '20px',
              border: '1px solid #ddd5ca',
              background: '#fcfbf8',
            }}
          >
            <H5 mb="lg" style={{ color: '#2d2924' }}>
              Titulos recientes del catalogo
            </H5>

            <Box display="grid" style={{ gap: '12px' }}>
              {data.recentBooks.map((book) => (
                <Box
                  key={book.id}
                  p="lg"
                  style={{
                    borderRadius: '14px',
                    border: '1px solid #e3dbd0',
                    background: '#ffffff',
                  }}
                >
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="flex-start"
                    style={{ gap: '12px' }}
                  >
                    <Box>
                      <Text
                        fontWeight="bold"
                        style={{ color: '#2d2924', fontSize: '15px' }}
                      >
                        {book.title}
                      </Text>
                      <Text
                        mt="xs"
                        style={{ color: '#6a645d', fontSize: '13px' }}
                      >
                        {book.author}
                      </Text>
                      <Text
                        mt="xs"
                        style={{ color: '#827a71', fontSize: '12px' }}
                      >
                        {formatDate(book.publishedDate)}
                      </Text>
                    </Box>
                    <Badge variant={getStatusVariant(book.status)}>
                      {getStatusLabel(book.status)}
                    </Badge>
                  </Box>

                  <Text
                    mt="md"
                    style={{
                      color: '#71695f',
                      fontSize: '13px',
                      lineHeight: 1.6,
                    }}
                  >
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
