(function (React, adminjs, designSystem) {
  'use strict';

  function _interopDefault (e) { return e && e.__esModule ? e : { default: e }; }

  var React__default = /*#__PURE__*/_interopDefault(React);

  const api = new adminjs.ApiClient();
  const formatNumber = value => new Intl.NumberFormat('es-ES').format(value);
  const formatDate = value => new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(new Date(value));
  const getStatusLabel = status => {
    if (status === 'available') {
      return 'Disponible';
    }
    return 'Inactivo';
  };
  const getStatusVariant = status => {
    if (status === 'available') {
      return 'success';
    }
    return 'secondary';
  };
  const Dashboard = () => {
    const sendNotice = adminjs.useNotice();
    const [data, setData] = React.useState(null);
    const [loading, setLoading] = React.useState(true);
    const [hasError, setHasError] = React.useState(false);
    React.useEffect(() => {
      let mounted = true;
      const loadDashboard = async () => {
        try {
          const response = await api.getDashboard();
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
            type: 'error'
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
      return /*#__PURE__*/React__default.default.createElement(designSystem.Box, {
        flex: true,
        justifyContent: "center",
        alignItems: "center",
        height: "60vh"
      }, /*#__PURE__*/React__default.default.createElement(designSystem.Loader, null));
    }
    if (hasError || !data) {
      return /*#__PURE__*/React__default.default.createElement(designSystem.Box, {
        p: ['lg', 'xl']
      }, /*#__PURE__*/React__default.default.createElement(designSystem.MessageBox, {
        variant: "danger",
        message: "No se pudieron obtener los datos del panel administrativo."
      }));
    }
    const statCards = [{
      label: 'Libros registrados',
      value: formatNumber(data.metrics.totalBooks),
      detail: `${formatNumber(data.metrics.availableBooks)} disponibles en catalogo`
    }, {
      label: 'Autores catalogados',
      value: formatNumber(data.metrics.totalAuthors),
      detail: 'Base activa de autores registrados'
    }, {
      label: 'Generos organizados',
      value: formatNumber(data.metrics.totalGenres),
      detail: 'Clasificacion actual del acervo'
    }, {
      label: 'Disponibilidad general',
      value: `${data.metrics.availabilityRate}%`,
      detail: 'Relacion entre stock y disponibilidad'
    }];
    const maxGenreCount = data.popularGenres[0]?.booksCount ?? 1;
    return /*#__PURE__*/React__default.default.createElement(designSystem.Box, {
      minHeight: "100vh",
      p: ['default', 'xl'],
      style: {
        background: 'radial-gradient(circle at 10% 0%, #f4f1eb 0, transparent 30%), radial-gradient(circle at 100% 100%, #e7e0d6 0, transparent 28%), #f8f6f2'
      }
    }, /*#__PURE__*/React__default.default.createElement(designSystem.Box, {
      maxWidth: 1280,
      mx: "auto",
      display: "grid",
      style: {
        gap: '24px'
      }
    }, /*#__PURE__*/React__default.default.createElement(designSystem.Box, {
      variant: "container",
      p: ['xl', 'xxl'],
      style: {
        border: '1px solid #d9d2c7',
        borderRadius: '22px',
        background: 'linear-gradient(135deg, #f3eee7 0%, #ebe5dc 100%)',
        boxShadow: '0 16px 40px rgba(48, 43, 37, 0.08)'
      }
    }, /*#__PURE__*/React__default.default.createElement(designSystem.Box, {
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "space-between",
      alignItems: "center",
      style: {
        gap: '16px'
      }
    }, /*#__PURE__*/React__default.default.createElement(designSystem.Box, {
      maxWidth: 760
    }, /*#__PURE__*/React__default.default.createElement(designSystem.Badge, {
      outline: true,
      style: {
        letterSpacing: '0.08em',
        textTransform: 'uppercase'
      }
    }, "Biblioteca administrativa"), /*#__PURE__*/React__default.default.createElement(designSystem.H2, {
      mt: "lg",
      mb: "sm",
      style: {
        color: '#2a2723',
        fontWeight: 700
      }
    }, "Dashboard operativo del catalogo"), /*#__PURE__*/React__default.default.createElement(designSystem.Text, {
      style: {
        color: '#666159',
        lineHeight: 1.7,
        fontSize: '15px'
      }
    }, "Vista ejecutiva del fondo bibliografico con inventario real, cobertura disponible, generos con mayor presencia y titulos mas recientes cargados al sistema.")), /*#__PURE__*/React__default.default.createElement(designSystem.Box, {
      textAlign: "right",
      minWidth: 220
    }, /*#__PURE__*/React__default.default.createElement(designSystem.Box, {
      display: "flex",
      justifyContent: "flex-end",
      mb: "md"
    }, /*#__PURE__*/React__default.default.createElement(designSystem.Illustration, {
      variant: "DocumentSearch",
      width: 120,
      height: 84
    })), /*#__PURE__*/React__default.default.createElement(designSystem.Text, {
      fontWeight: "bold",
      style: {
        color: '#4e463c'
      }
    }, "Actualizado"), /*#__PURE__*/React__default.default.createElement(designSystem.Text, {
      style: {
        color: '#6f685e'
      }
    }, formatDate(data.generatedAt)))), /*#__PURE__*/React__default.default.createElement(designSystem.Box, {
      mt: "xl",
      display: "grid",
      style: {
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '14px'
      }
    }, statCards.map(card => /*#__PURE__*/React__default.default.createElement(designSystem.Box, {
      key: card.label,
      variant: "container",
      p: "lg",
      style: {
        borderRadius: '16px',
        border: '1px solid #d8d1c5',
        background: 'rgba(255, 255, 255, 0.76)',
        backdropFilter: 'blur(8px)'
      }
    }, /*#__PURE__*/React__default.default.createElement(designSystem.Text, {
      style: {
        color: '#70695f',
        fontSize: '13px',
        marginBottom: '8px'
      }
    }, card.label), /*#__PURE__*/React__default.default.createElement(designSystem.H2, {
      my: "0",
      style: {
        color: '#2c2925',
        fontSize: '28px'
      }
    }, card.value), /*#__PURE__*/React__default.default.createElement(designSystem.Text, {
      mt: "sm",
      style: {
        color: '#5e685e',
        fontSize: '13px'
      }
    }, card.detail))))), /*#__PURE__*/React__default.default.createElement(designSystem.Box, {
      display: "grid",
      style: {
        gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 0.9fr)',
        gap: '24px'
      }
    }, /*#__PURE__*/React__default.default.createElement(designSystem.Box, {
      variant: "container",
      p: ['lg', 'xl'],
      style: {
        borderRadius: '20px',
        border: '1px solid #ddd5ca',
        background: '#fcfbf8'
      }
    }, /*#__PURE__*/React__default.default.createElement(designSystem.H5, {
      mb: "lg",
      style: {
        color: '#2d2924'
      }
    }, "Generos con mayor representacion"), /*#__PURE__*/React__default.default.createElement(designSystem.Box, {
      display: "grid",
      style: {
        gap: '12px'
      }
    }, data.popularGenres.map(genre => {
      const width = maxGenreCount ? genre.booksCount / maxGenreCount * 100 : 0;
      return /*#__PURE__*/React__default.default.createElement(designSystem.Box, {
        key: genre.name,
        p: "lg",
        style: {
          borderRadius: '14px',
          border: '1px solid #e1d9cf',
          background: '#f3efe8'
        }
      }, /*#__PURE__*/React__default.default.createElement(designSystem.Box, {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        mb: "sm",
        style: {
          gap: '12px'
        }
      }, /*#__PURE__*/React__default.default.createElement(designSystem.Text, {
        fontWeight: "bold",
        style: {
          color: '#2e2a25'
        }
      }, genre.name), /*#__PURE__*/React__default.default.createElement(designSystem.Badge, {
        outline: true
      }, formatNumber(genre.booksCount), " titulos")), /*#__PURE__*/React__default.default.createElement(designSystem.Box, {
        "aria-hidden": "true",
        style: {
          height: '9px',
          borderRadius: '999px',
          background: '#ddd4c7',
          overflow: 'hidden'
        }
      }, /*#__PURE__*/React__default.default.createElement(designSystem.Box, {
        style: {
          height: '100%',
          width: `${width}%`,
          borderRadius: '999px',
          background: 'linear-gradient(90deg, #7a6b57 0%, #534637 100%)'
        }
      })));
    }), !data.popularGenres.length && /*#__PURE__*/React__default.default.createElement(designSystem.MessageBox, {
      variant: "info",
      message: "Aun no hay generos con libros asociados para mostrar estadisticas."
    }))), /*#__PURE__*/React__default.default.createElement(designSystem.Box, {
      variant: "container",
      p: ['lg', 'xl'],
      style: {
        borderRadius: '20px',
        border: '1px solid #ddd5ca',
        background: '#fcfbf8'
      }
    }, /*#__PURE__*/React__default.default.createElement(designSystem.H5, {
      mb: "lg",
      style: {
        color: '#2d2924'
      }
    }, "Titulos recientes del catalogo"), /*#__PURE__*/React__default.default.createElement(designSystem.Box, {
      display: "grid",
      style: {
        gap: '12px'
      }
    }, data.recentBooks.map(book => /*#__PURE__*/React__default.default.createElement(designSystem.Box, {
      key: book.id,
      p: "lg",
      style: {
        borderRadius: '14px',
        border: '1px solid #e3dbd0',
        background: '#ffffff'
      }
    }, /*#__PURE__*/React__default.default.createElement(designSystem.Box, {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      style: {
        gap: '12px'
      }
    }, /*#__PURE__*/React__default.default.createElement(designSystem.Box, null, /*#__PURE__*/React__default.default.createElement(designSystem.Text, {
      fontWeight: "bold",
      style: {
        color: '#2d2924',
        fontSize: '15px'
      }
    }, book.title), /*#__PURE__*/React__default.default.createElement(designSystem.Text, {
      mt: "xs",
      style: {
        color: '#6a645d',
        fontSize: '13px'
      }
    }, book.author), /*#__PURE__*/React__default.default.createElement(designSystem.Text, {
      mt: "xs",
      style: {
        color: '#827a71',
        fontSize: '12px'
      }
    }, formatDate(book.publishedDate))), /*#__PURE__*/React__default.default.createElement(designSystem.Badge, {
      variant: getStatusVariant(book.status)
    }, getStatusLabel(book.status))), /*#__PURE__*/React__default.default.createElement(designSystem.Text, {
      mt: "md",
      style: {
        color: '#71695f',
        fontSize: '13px',
        lineHeight: 1.6
      }
    }, book.genres.length ? book.genres.join(' • ') : 'Sin genero asignado'))), !data.recentBooks.length && /*#__PURE__*/React__default.default.createElement(designSystem.MessageBox, {
      variant: "info",
      message: "No hay libros registrados todavia en el catalogo."
    }))))));
  };

  AdminJS.UserComponents = {};
  AdminJS.UserComponents.dashboard = Dashboard;

})(React, AdminJS, AdminJSDesignSystem);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYnVuZGxlLmpzIiwic291cmNlcyI6WyIuLi9zcmMvYWRtaW4vZGFzaGJvYXJkLnRzeCIsImVudHJ5LmpzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBSZWFjdCwgeyB1c2VFZmZlY3QsIHVzZVN0YXRlIH0gZnJvbSAncmVhY3QnO1xyXG5pbXBvcnQgeyBBcGlDbGllbnQsIHVzZU5vdGljZSB9IGZyb20gJ2FkbWluanMnO1xyXG5pbXBvcnQge1xyXG4gIEJhZGdlLFxyXG4gIEJveCxcclxuICBIMixcclxuICBINSxcclxuICBJbGx1c3RyYXRpb24sXHJcbiAgTG9hZGVyLFxyXG4gIE1lc3NhZ2VCb3gsXHJcbiAgVGV4dCxcclxufSBmcm9tICdAYWRtaW5qcy9kZXNpZ24tc3lzdGVtJztcclxuXHJcbnR5cGUgRGFzaGJvYXJkUmVzcG9uc2UgPSB7XHJcbiAgbWV0cmljczoge1xyXG4gICAgdG90YWxCb29rczogbnVtYmVyO1xyXG4gICAgYXZhaWxhYmxlQm9va3M6IG51bWJlcjtcclxuICAgIHRvdGFsQXV0aG9yczogbnVtYmVyO1xyXG4gICAgdG90YWxHZW5yZXM6IG51bWJlcjtcclxuICAgIGF2YWlsYWJpbGl0eVJhdGU6IG51bWJlcjtcclxuICB9O1xyXG4gIHBvcHVsYXJHZW5yZXM6IEFycmF5PHtcclxuICAgIG5hbWU6IHN0cmluZztcclxuICAgIGJvb2tzQ291bnQ6IG51bWJlcjtcclxuICB9PjtcclxuICByZWNlbnRCb29rczogQXJyYXk8e1xyXG4gICAgaWQ6IHN0cmluZztcclxuICAgIHRpdGxlOiBzdHJpbmc7XHJcbiAgICBwdWJsaXNoZWREYXRlOiBzdHJpbmc7XHJcbiAgICBzdGF0dXM6IHN0cmluZztcclxuICAgIGF1dGhvcjogc3RyaW5nO1xyXG4gICAgZ2VucmVzOiBzdHJpbmdbXTtcclxuICB9PjtcclxuICBnZW5lcmF0ZWRBdDogc3RyaW5nO1xyXG59O1xyXG5cclxuY29uc3QgYXBpID0gbmV3IEFwaUNsaWVudCgpO1xyXG5cclxuY29uc3QgZm9ybWF0TnVtYmVyID0gKHZhbHVlOiBudW1iZXIpID0+XHJcbiAgbmV3IEludGwuTnVtYmVyRm9ybWF0KCdlcy1FUycpLmZvcm1hdCh2YWx1ZSk7XHJcblxyXG5jb25zdCBmb3JtYXREYXRlID0gKHZhbHVlOiBzdHJpbmcpID0+XHJcbiAgbmV3IEludGwuRGF0ZVRpbWVGb3JtYXQoJ2VzLUVTJywge1xyXG4gICAgZGF5OiAnMi1kaWdpdCcsXHJcbiAgICBtb250aDogJ3Nob3J0JyxcclxuICAgIHllYXI6ICdudW1lcmljJyxcclxuICB9KS5mb3JtYXQobmV3IERhdGUodmFsdWUpKTtcclxuXHJcbmNvbnN0IGdldFN0YXR1c0xhYmVsID0gKHN0YXR1czogc3RyaW5nKSA9PiB7XHJcbiAgaWYgKHN0YXR1cyA9PT0gJ2F2YWlsYWJsZScpIHtcclxuICAgIHJldHVybiAnRGlzcG9uaWJsZSc7XHJcbiAgfVxyXG5cclxuICByZXR1cm4gJ0luYWN0aXZvJztcclxufTtcclxuXHJcbmNvbnN0IGdldFN0YXR1c1ZhcmlhbnQgPSAoc3RhdHVzOiBzdHJpbmcpID0+IHtcclxuICBpZiAoc3RhdHVzID09PSAnYXZhaWxhYmxlJykge1xyXG4gICAgcmV0dXJuICdzdWNjZXNzJztcclxuICB9XHJcblxyXG4gIHJldHVybiAnc2Vjb25kYXJ5JztcclxufTtcclxuXHJcbmNvbnN0IERhc2hib2FyZCA9ICgpID0+IHtcclxuICBjb25zdCBzZW5kTm90aWNlID0gdXNlTm90aWNlKCk7XHJcbiAgY29uc3QgW2RhdGEsIHNldERhdGFdID0gdXNlU3RhdGU8RGFzaGJvYXJkUmVzcG9uc2UgfCBudWxsPihudWxsKTtcclxuICBjb25zdCBbbG9hZGluZywgc2V0TG9hZGluZ10gPSB1c2VTdGF0ZSh0cnVlKTtcclxuICBjb25zdCBbaGFzRXJyb3IsIHNldEhhc0Vycm9yXSA9IHVzZVN0YXRlKGZhbHNlKTtcclxuXHJcbiAgdXNlRWZmZWN0KCgpID0+IHtcclxuICAgIGxldCBtb3VudGVkID0gdHJ1ZTtcclxuXHJcbiAgICBjb25zdCBsb2FkRGFzaGJvYXJkID0gYXN5bmMgKCkgPT4ge1xyXG4gICAgICB0cnkge1xyXG4gICAgICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgYXBpLmdldERhc2hib2FyZDxEYXNoYm9hcmRSZXNwb25zZT4oKTtcclxuXHJcbiAgICAgICAgaWYgKCFtb3VudGVkKSB7XHJcbiAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBzZXREYXRhKHJlc3BvbnNlLmRhdGEpO1xyXG4gICAgICAgIHNldEhhc0Vycm9yKGZhbHNlKTtcclxuICAgICAgfSBjYXRjaCB7XHJcbiAgICAgICAgaWYgKCFtb3VudGVkKSB7XHJcbiAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBzZXRIYXNFcnJvcih0cnVlKTtcclxuICAgICAgICBzZW5kTm90aWNlKHtcclxuICAgICAgICAgIG1lc3NhZ2U6ICdObyBmdWUgcG9zaWJsZSBjYXJnYXIgbG9zIGluZGljYWRvcmVzIGRlbCBkYXNoYm9hcmQuJyxcclxuICAgICAgICAgIHR5cGU6ICdlcnJvcicsXHJcbiAgICAgICAgfSk7XHJcbiAgICAgIH0gZmluYWxseSB7XHJcbiAgICAgICAgaWYgKG1vdW50ZWQpIHtcclxuICAgICAgICAgIHNldExvYWRpbmcoZmFsc2UpO1xyXG4gICAgICAgIH1cclxuICAgICAgfVxyXG4gICAgfTtcclxuXHJcbiAgICBsb2FkRGFzaGJvYXJkKCk7XHJcblxyXG4gICAgcmV0dXJuICgpID0+IHtcclxuICAgICAgbW91bnRlZCA9IGZhbHNlO1xyXG4gICAgfTtcclxuICB9LCBbc2VuZE5vdGljZV0pO1xyXG5cclxuICBpZiAobG9hZGluZykge1xyXG4gICAgcmV0dXJuIChcclxuICAgICAgPEJveCBmbGV4IGp1c3RpZnlDb250ZW50PVwiY2VudGVyXCIgYWxpZ25JdGVtcz1cImNlbnRlclwiIGhlaWdodD1cIjYwdmhcIj5cclxuICAgICAgICA8TG9hZGVyIC8+XHJcbiAgICAgIDwvQm94PlxyXG4gICAgKTtcclxuICB9XHJcblxyXG4gIGlmIChoYXNFcnJvciB8fCAhZGF0YSkge1xyXG4gICAgcmV0dXJuIChcclxuICAgICAgPEJveCBwPXtbJ2xnJywgJ3hsJ119PlxyXG4gICAgICAgIDxNZXNzYWdlQm94XHJcbiAgICAgICAgICB2YXJpYW50PVwiZGFuZ2VyXCJcclxuICAgICAgICAgIG1lc3NhZ2U9XCJObyBzZSBwdWRpZXJvbiBvYnRlbmVyIGxvcyBkYXRvcyBkZWwgcGFuZWwgYWRtaW5pc3RyYXRpdm8uXCJcclxuICAgICAgICAvPlxyXG4gICAgICA8L0JveD5cclxuICAgICk7XHJcbiAgfVxyXG5cclxuICBjb25zdCBzdGF0Q2FyZHMgPSBbXHJcbiAgICB7XHJcbiAgICAgIGxhYmVsOiAnTGlicm9zIHJlZ2lzdHJhZG9zJyxcclxuICAgICAgdmFsdWU6IGZvcm1hdE51bWJlcihkYXRhLm1ldHJpY3MudG90YWxCb29rcyksXHJcbiAgICAgIGRldGFpbDogYCR7Zm9ybWF0TnVtYmVyKGRhdGEubWV0cmljcy5hdmFpbGFibGVCb29rcyl9IGRpc3BvbmlibGVzIGVuIGNhdGFsb2dvYCxcclxuICAgIH0sXHJcbiAgICB7XHJcbiAgICAgIGxhYmVsOiAnQXV0b3JlcyBjYXRhbG9nYWRvcycsXHJcbiAgICAgIHZhbHVlOiBmb3JtYXROdW1iZXIoZGF0YS5tZXRyaWNzLnRvdGFsQXV0aG9ycyksXHJcbiAgICAgIGRldGFpbDogJ0Jhc2UgYWN0aXZhIGRlIGF1dG9yZXMgcmVnaXN0cmFkb3MnLFxyXG4gICAgfSxcclxuICAgIHtcclxuICAgICAgbGFiZWw6ICdHZW5lcm9zIG9yZ2FuaXphZG9zJyxcclxuICAgICAgdmFsdWU6IGZvcm1hdE51bWJlcihkYXRhLm1ldHJpY3MudG90YWxHZW5yZXMpLFxyXG4gICAgICBkZXRhaWw6ICdDbGFzaWZpY2FjaW9uIGFjdHVhbCBkZWwgYWNlcnZvJyxcclxuICAgIH0sXHJcbiAgICB7XHJcbiAgICAgIGxhYmVsOiAnRGlzcG9uaWJpbGlkYWQgZ2VuZXJhbCcsXHJcbiAgICAgIHZhbHVlOiBgJHtkYXRhLm1ldHJpY3MuYXZhaWxhYmlsaXR5UmF0ZX0lYCxcclxuICAgICAgZGV0YWlsOiAnUmVsYWNpb24gZW50cmUgc3RvY2sgeSBkaXNwb25pYmlsaWRhZCcsXHJcbiAgICB9LFxyXG4gIF07XHJcblxyXG4gIGNvbnN0IG1heEdlbnJlQ291bnQgPSBkYXRhLnBvcHVsYXJHZW5yZXNbMF0/LmJvb2tzQ291bnQgPz8gMTtcclxuXHJcbiAgcmV0dXJuIChcclxuICAgIDxCb3hcclxuICAgICAgbWluSGVpZ2h0PVwiMTAwdmhcIlxyXG4gICAgICBwPXtbJ2RlZmF1bHQnLCAneGwnXX1cclxuICAgICAgc3R5bGU9e3tcclxuICAgICAgICBiYWNrZ3JvdW5kOlxyXG4gICAgICAgICAgJ3JhZGlhbC1ncmFkaWVudChjaXJjbGUgYXQgMTAlIDAlLCAjZjRmMWViIDAsIHRyYW5zcGFyZW50IDMwJSksIHJhZGlhbC1ncmFkaWVudChjaXJjbGUgYXQgMTAwJSAxMDAlLCAjZTdlMGQ2IDAsIHRyYW5zcGFyZW50IDI4JSksICNmOGY2ZjInLFxyXG4gICAgICB9fVxyXG4gICAgPlxyXG4gICAgICA8Qm94IG1heFdpZHRoPXsxMjgwfSBteD1cImF1dG9cIiBkaXNwbGF5PVwiZ3JpZFwiIHN0eWxlPXt7IGdhcDogJzI0cHgnIH19PlxyXG4gICAgICAgIDxCb3hcclxuICAgICAgICAgIHZhcmlhbnQ9XCJjb250YWluZXJcIlxyXG4gICAgICAgICAgcD17Wyd4bCcsICd4eGwnXX1cclxuICAgICAgICAgIHN0eWxlPXt7XHJcbiAgICAgICAgICAgIGJvcmRlcjogJzFweCBzb2xpZCAjZDlkMmM3JyxcclxuICAgICAgICAgICAgYm9yZGVyUmFkaXVzOiAnMjJweCcsXHJcbiAgICAgICAgICAgIGJhY2tncm91bmQ6ICdsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjZjNlZWU3IDAlLCAjZWJlNWRjIDEwMCUpJyxcclxuICAgICAgICAgICAgYm94U2hhZG93OiAnMCAxNnB4IDQwcHggcmdiYSg0OCwgNDMsIDM3LCAwLjA4KScsXHJcbiAgICAgICAgICB9fVxyXG4gICAgICAgID5cclxuICAgICAgICAgIDxCb3hcclxuICAgICAgICAgICAgZGlzcGxheT1cImZsZXhcIlxyXG4gICAgICAgICAgICBmbGV4V3JhcD1cIndyYXBcIlxyXG4gICAgICAgICAgICBqdXN0aWZ5Q29udGVudD1cInNwYWNlLWJldHdlZW5cIlxyXG4gICAgICAgICAgICBhbGlnbkl0ZW1zPVwiY2VudGVyXCJcclxuICAgICAgICAgICAgc3R5bGU9e3sgZ2FwOiAnMTZweCcgfX1cclxuICAgICAgICAgID5cclxuICAgICAgICAgICAgPEJveCBtYXhXaWR0aD17NzYwfT5cclxuICAgICAgICAgICAgICA8QmFkZ2VcclxuICAgICAgICAgICAgICAgIG91dGxpbmVcclxuICAgICAgICAgICAgICAgIHN0eWxlPXt7IGxldHRlclNwYWNpbmc6ICcwLjA4ZW0nLCB0ZXh0VHJhbnNmb3JtOiAndXBwZXJjYXNlJyB9fVxyXG4gICAgICAgICAgICAgID5cclxuICAgICAgICAgICAgICAgIEJpYmxpb3RlY2EgYWRtaW5pc3RyYXRpdmFcclxuICAgICAgICAgICAgICA8L0JhZGdlPlxyXG4gICAgICAgICAgICAgIDxIMiBtdD1cImxnXCIgbWI9XCJzbVwiIHN0eWxlPXt7IGNvbG9yOiAnIzJhMjcyMycsIGZvbnRXZWlnaHQ6IDcwMCB9fT5cclxuICAgICAgICAgICAgICAgIERhc2hib2FyZCBvcGVyYXRpdm8gZGVsIGNhdGFsb2dvXHJcbiAgICAgICAgICAgICAgPC9IMj5cclxuICAgICAgICAgICAgICA8VGV4dFxyXG4gICAgICAgICAgICAgICAgc3R5bGU9e3sgY29sb3I6ICcjNjY2MTU5JywgbGluZUhlaWdodDogMS43LCBmb250U2l6ZTogJzE1cHgnIH19XHJcbiAgICAgICAgICAgICAgPlxyXG4gICAgICAgICAgICAgICAgVmlzdGEgZWplY3V0aXZhIGRlbCBmb25kbyBiaWJsaW9ncmFmaWNvIGNvbiBpbnZlbnRhcmlvIHJlYWwsXHJcbiAgICAgICAgICAgICAgICBjb2JlcnR1cmEgZGlzcG9uaWJsZSwgZ2VuZXJvcyBjb24gbWF5b3IgcHJlc2VuY2lhIHkgdGl0dWxvcyBtYXNcclxuICAgICAgICAgICAgICAgIHJlY2llbnRlcyBjYXJnYWRvcyBhbCBzaXN0ZW1hLlxyXG4gICAgICAgICAgICAgIDwvVGV4dD5cclxuICAgICAgICAgICAgPC9Cb3g+XHJcblxyXG4gICAgICAgICAgICA8Qm94IHRleHRBbGlnbj1cInJpZ2h0XCIgbWluV2lkdGg9ezIyMH0+XHJcbiAgICAgICAgICAgICAgPEJveCBkaXNwbGF5PVwiZmxleFwiIGp1c3RpZnlDb250ZW50PVwiZmxleC1lbmRcIiBtYj1cIm1kXCI+XHJcbiAgICAgICAgICAgICAgICA8SWxsdXN0cmF0aW9uXHJcbiAgICAgICAgICAgICAgICAgIHZhcmlhbnQ9XCJEb2N1bWVudFNlYXJjaFwiXHJcbiAgICAgICAgICAgICAgICAgIHdpZHRoPXsxMjB9XHJcbiAgICAgICAgICAgICAgICAgIGhlaWdodD17ODR9XHJcbiAgICAgICAgICAgICAgICAvPlxyXG4gICAgICAgICAgICAgIDwvQm94PlxyXG4gICAgICAgICAgICAgIDxUZXh0IGZvbnRXZWlnaHQ9XCJib2xkXCIgc3R5bGU9e3sgY29sb3I6ICcjNGU0NjNjJyB9fT5cclxuICAgICAgICAgICAgICAgIEFjdHVhbGl6YWRvXHJcbiAgICAgICAgICAgICAgPC9UZXh0PlxyXG4gICAgICAgICAgICAgIDxUZXh0IHN0eWxlPXt7IGNvbG9yOiAnIzZmNjg1ZScgfX0+XHJcbiAgICAgICAgICAgICAgICB7Zm9ybWF0RGF0ZShkYXRhLmdlbmVyYXRlZEF0KX1cclxuICAgICAgICAgICAgICA8L1RleHQ+XHJcbiAgICAgICAgICAgIDwvQm94PlxyXG4gICAgICAgICAgPC9Cb3g+XHJcblxyXG4gICAgICAgICAgPEJveFxyXG4gICAgICAgICAgICBtdD1cInhsXCJcclxuICAgICAgICAgICAgZGlzcGxheT1cImdyaWRcIlxyXG4gICAgICAgICAgICBzdHlsZT17e1xyXG4gICAgICAgICAgICAgIGdyaWRUZW1wbGF0ZUNvbHVtbnM6ICdyZXBlYXQoYXV0by1maXQsIG1pbm1heCgyMjBweCwgMWZyKSknLFxyXG4gICAgICAgICAgICAgIGdhcDogJzE0cHgnLFxyXG4gICAgICAgICAgICB9fVxyXG4gICAgICAgICAgPlxyXG4gICAgICAgICAgICB7c3RhdENhcmRzLm1hcCgoY2FyZCkgPT4gKFxyXG4gICAgICAgICAgICAgIDxCb3hcclxuICAgICAgICAgICAgICAgIGtleT17Y2FyZC5sYWJlbH1cclxuICAgICAgICAgICAgICAgIHZhcmlhbnQ9XCJjb250YWluZXJcIlxyXG4gICAgICAgICAgICAgICAgcD1cImxnXCJcclxuICAgICAgICAgICAgICAgIHN0eWxlPXt7XHJcbiAgICAgICAgICAgICAgICAgIGJvcmRlclJhZGl1czogJzE2cHgnLFxyXG4gICAgICAgICAgICAgICAgICBib3JkZXI6ICcxcHggc29saWQgI2Q4ZDFjNScsXHJcbiAgICAgICAgICAgICAgICAgIGJhY2tncm91bmQ6ICdyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuNzYpJyxcclxuICAgICAgICAgICAgICAgICAgYmFja2Ryb3BGaWx0ZXI6ICdibHVyKDhweCknLFxyXG4gICAgICAgICAgICAgICAgfX1cclxuICAgICAgICAgICAgICA+XHJcbiAgICAgICAgICAgICAgICA8VGV4dFxyXG4gICAgICAgICAgICAgICAgICBzdHlsZT17e1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbG9yOiAnIzcwNjk1ZicsXHJcbiAgICAgICAgICAgICAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcclxuICAgICAgICAgICAgICAgICAgICBtYXJnaW5Cb3R0b206ICc4cHgnLFxyXG4gICAgICAgICAgICAgICAgICB9fVxyXG4gICAgICAgICAgICAgICAgPlxyXG4gICAgICAgICAgICAgICAgICB7Y2FyZC5sYWJlbH1cclxuICAgICAgICAgICAgICAgIDwvVGV4dD5cclxuICAgICAgICAgICAgICAgIDxIMiBteT1cIjBcIiBzdHlsZT17eyBjb2xvcjogJyMyYzI5MjUnLCBmb250U2l6ZTogJzI4cHgnIH19PlxyXG4gICAgICAgICAgICAgICAgICB7Y2FyZC52YWx1ZX1cclxuICAgICAgICAgICAgICAgIDwvSDI+XHJcbiAgICAgICAgICAgICAgICA8VGV4dCBtdD1cInNtXCIgc3R5bGU9e3sgY29sb3I6ICcjNWU2ODVlJywgZm9udFNpemU6ICcxM3B4JyB9fT5cclxuICAgICAgICAgICAgICAgICAge2NhcmQuZGV0YWlsfVxyXG4gICAgICAgICAgICAgICAgPC9UZXh0PlxyXG4gICAgICAgICAgICAgIDwvQm94PlxyXG4gICAgICAgICAgICApKX1cclxuICAgICAgICAgIDwvQm94PlxyXG4gICAgICAgIDwvQm94PlxyXG5cclxuICAgICAgICA8Qm94XHJcbiAgICAgICAgICBkaXNwbGF5PVwiZ3JpZFwiXHJcbiAgICAgICAgICBzdHlsZT17e1xyXG4gICAgICAgICAgICBncmlkVGVtcGxhdGVDb2x1bW5zOiAnbWlubWF4KDAsIDEuMWZyKSBtaW5tYXgoMCwgMC45ZnIpJyxcclxuICAgICAgICAgICAgZ2FwOiAnMjRweCcsXHJcbiAgICAgICAgICB9fVxyXG4gICAgICAgID5cclxuICAgICAgICAgIDxCb3hcclxuICAgICAgICAgICAgdmFyaWFudD1cImNvbnRhaW5lclwiXHJcbiAgICAgICAgICAgIHA9e1snbGcnLCAneGwnXX1cclxuICAgICAgICAgICAgc3R5bGU9e3tcclxuICAgICAgICAgICAgICBib3JkZXJSYWRpdXM6ICcyMHB4JyxcclxuICAgICAgICAgICAgICBib3JkZXI6ICcxcHggc29saWQgI2RkZDVjYScsXHJcbiAgICAgICAgICAgICAgYmFja2dyb3VuZDogJyNmY2ZiZjgnLFxyXG4gICAgICAgICAgICB9fVxyXG4gICAgICAgICAgPlxyXG4gICAgICAgICAgICA8SDUgbWI9XCJsZ1wiIHN0eWxlPXt7IGNvbG9yOiAnIzJkMjkyNCcgfX0+XHJcbiAgICAgICAgICAgICAgR2VuZXJvcyBjb24gbWF5b3IgcmVwcmVzZW50YWNpb25cclxuICAgICAgICAgICAgPC9INT5cclxuXHJcbiAgICAgICAgICAgIDxCb3ggZGlzcGxheT1cImdyaWRcIiBzdHlsZT17eyBnYXA6ICcxMnB4JyB9fT5cclxuICAgICAgICAgICAgICB7ZGF0YS5wb3B1bGFyR2VucmVzLm1hcCgoZ2VucmUpID0+IHtcclxuICAgICAgICAgICAgICAgIGNvbnN0IHdpZHRoID0gbWF4R2VucmVDb3VudFxyXG4gICAgICAgICAgICAgICAgICA/IChnZW5yZS5ib29rc0NvdW50IC8gbWF4R2VucmVDb3VudCkgKiAxMDBcclxuICAgICAgICAgICAgICAgICAgOiAwO1xyXG5cclxuICAgICAgICAgICAgICAgIHJldHVybiAoXHJcbiAgICAgICAgICAgICAgICAgIDxCb3hcclxuICAgICAgICAgICAgICAgICAgICBrZXk9e2dlbnJlLm5hbWV9XHJcbiAgICAgICAgICAgICAgICAgICAgcD1cImxnXCJcclxuICAgICAgICAgICAgICAgICAgICBzdHlsZT17e1xyXG4gICAgICAgICAgICAgICAgICAgICAgYm9yZGVyUmFkaXVzOiAnMTRweCcsXHJcbiAgICAgICAgICAgICAgICAgICAgICBib3JkZXI6ICcxcHggc29saWQgI2UxZDljZicsXHJcbiAgICAgICAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kOiAnI2YzZWZlOCcsXHJcbiAgICAgICAgICAgICAgICAgICAgfX1cclxuICAgICAgICAgICAgICAgICAgPlxyXG4gICAgICAgICAgICAgICAgICAgIDxCb3hcclxuICAgICAgICAgICAgICAgICAgICAgIGRpc3BsYXk9XCJmbGV4XCJcclxuICAgICAgICAgICAgICAgICAgICAgIGp1c3RpZnlDb250ZW50PVwic3BhY2UtYmV0d2VlblwiXHJcbiAgICAgICAgICAgICAgICAgICAgICBhbGlnbkl0ZW1zPVwiY2VudGVyXCJcclxuICAgICAgICAgICAgICAgICAgICAgIG1iPVwic21cIlxyXG4gICAgICAgICAgICAgICAgICAgICAgc3R5bGU9e3sgZ2FwOiAnMTJweCcgfX1cclxuICAgICAgICAgICAgICAgICAgICA+XHJcbiAgICAgICAgICAgICAgICAgICAgICA8VGV4dCBmb250V2VpZ2h0PVwiYm9sZFwiIHN0eWxlPXt7IGNvbG9yOiAnIzJlMmEyNScgfX0+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHtnZW5yZS5uYW1lfVxyXG4gICAgICAgICAgICAgICAgICAgICAgPC9UZXh0PlxyXG4gICAgICAgICAgICAgICAgICAgICAgPEJhZGdlIG91dGxpbmU+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHtmb3JtYXROdW1iZXIoZ2VucmUuYm9va3NDb3VudCl9IHRpdHVsb3NcclxuICAgICAgICAgICAgICAgICAgICAgIDwvQmFkZ2U+XHJcbiAgICAgICAgICAgICAgICAgICAgPC9Cb3g+XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIDxCb3hcclxuICAgICAgICAgICAgICAgICAgICAgIGFyaWEtaGlkZGVuPVwidHJ1ZVwiXHJcbiAgICAgICAgICAgICAgICAgICAgICBzdHlsZT17e1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBoZWlnaHQ6ICc5cHgnLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBib3JkZXJSYWRpdXM6ICc5OTlweCcsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGJhY2tncm91bmQ6ICcjZGRkNGM3JyxcclxuICAgICAgICAgICAgICAgICAgICAgICAgb3ZlcmZsb3c6ICdoaWRkZW4nLFxyXG4gICAgICAgICAgICAgICAgICAgICAgfX1cclxuICAgICAgICAgICAgICAgICAgICA+XHJcbiAgICAgICAgICAgICAgICAgICAgICA8Qm94XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHN0eWxlPXt7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgaGVpZ2h0OiAnMTAwJScsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgd2lkdGg6IGAke3dpZHRofSVgLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgIGJvcmRlclJhZGl1czogJzk5OXB4JyxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kOlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgJ2xpbmVhci1ncmFkaWVudCg5MGRlZywgIzdhNmI1NyAwJSwgIzUzNDYzNyAxMDAlKScsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIH19XHJcbiAgICAgICAgICAgICAgICAgICAgICAvPlxyXG4gICAgICAgICAgICAgICAgICAgIDwvQm94PlxyXG4gICAgICAgICAgICAgICAgICA8L0JveD5cclxuICAgICAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgICAgfSl9XHJcblxyXG4gICAgICAgICAgICAgIHshZGF0YS5wb3B1bGFyR2VucmVzLmxlbmd0aCAmJiAoXHJcbiAgICAgICAgICAgICAgICA8TWVzc2FnZUJveFxyXG4gICAgICAgICAgICAgICAgICB2YXJpYW50PVwiaW5mb1wiXHJcbiAgICAgICAgICAgICAgICAgIG1lc3NhZ2U9XCJBdW4gbm8gaGF5IGdlbmVyb3MgY29uIGxpYnJvcyBhc29jaWFkb3MgcGFyYSBtb3N0cmFyIGVzdGFkaXN0aWNhcy5cIlxyXG4gICAgICAgICAgICAgICAgLz5cclxuICAgICAgICAgICAgICApfVxyXG4gICAgICAgICAgICA8L0JveD5cclxuICAgICAgICAgIDwvQm94PlxyXG5cclxuICAgICAgICAgIDxCb3hcclxuICAgICAgICAgICAgdmFyaWFudD1cImNvbnRhaW5lclwiXHJcbiAgICAgICAgICAgIHA9e1snbGcnLCAneGwnXX1cclxuICAgICAgICAgICAgc3R5bGU9e3tcclxuICAgICAgICAgICAgICBib3JkZXJSYWRpdXM6ICcyMHB4JyxcclxuICAgICAgICAgICAgICBib3JkZXI6ICcxcHggc29saWQgI2RkZDVjYScsXHJcbiAgICAgICAgICAgICAgYmFja2dyb3VuZDogJyNmY2ZiZjgnLFxyXG4gICAgICAgICAgICB9fVxyXG4gICAgICAgICAgPlxyXG4gICAgICAgICAgICA8SDUgbWI9XCJsZ1wiIHN0eWxlPXt7IGNvbG9yOiAnIzJkMjkyNCcgfX0+XHJcbiAgICAgICAgICAgICAgVGl0dWxvcyByZWNpZW50ZXMgZGVsIGNhdGFsb2dvXHJcbiAgICAgICAgICAgIDwvSDU+XHJcblxyXG4gICAgICAgICAgICA8Qm94IGRpc3BsYXk9XCJncmlkXCIgc3R5bGU9e3sgZ2FwOiAnMTJweCcgfX0+XHJcbiAgICAgICAgICAgICAge2RhdGEucmVjZW50Qm9va3MubWFwKChib29rKSA9PiAoXHJcbiAgICAgICAgICAgICAgICA8Qm94XHJcbiAgICAgICAgICAgICAgICAgIGtleT17Ym9vay5pZH1cclxuICAgICAgICAgICAgICAgICAgcD1cImxnXCJcclxuICAgICAgICAgICAgICAgICAgc3R5bGU9e3tcclxuICAgICAgICAgICAgICAgICAgICBib3JkZXJSYWRpdXM6ICcxNHB4JyxcclxuICAgICAgICAgICAgICAgICAgICBib3JkZXI6ICcxcHggc29saWQgI2UzZGJkMCcsXHJcbiAgICAgICAgICAgICAgICAgICAgYmFja2dyb3VuZDogJyNmZmZmZmYnLFxyXG4gICAgICAgICAgICAgICAgICB9fVxyXG4gICAgICAgICAgICAgICAgPlxyXG4gICAgICAgICAgICAgICAgICA8Qm94XHJcbiAgICAgICAgICAgICAgICAgICAgZGlzcGxheT1cImZsZXhcIlxyXG4gICAgICAgICAgICAgICAgICAgIGp1c3RpZnlDb250ZW50PVwic3BhY2UtYmV0d2VlblwiXHJcbiAgICAgICAgICAgICAgICAgICAgYWxpZ25JdGVtcz1cImZsZXgtc3RhcnRcIlxyXG4gICAgICAgICAgICAgICAgICAgIHN0eWxlPXt7IGdhcDogJzEycHgnIH19XHJcbiAgICAgICAgICAgICAgICAgID5cclxuICAgICAgICAgICAgICAgICAgICA8Qm94PlxyXG4gICAgICAgICAgICAgICAgICAgICAgPFRleHRcclxuICAgICAgICAgICAgICAgICAgICAgICAgZm9udFdlaWdodD1cImJvbGRcIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICBzdHlsZT17eyBjb2xvcjogJyMyZDI5MjQnLCBmb250U2l6ZTogJzE1cHgnIH19XHJcbiAgICAgICAgICAgICAgICAgICAgICA+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHtib29rLnRpdGxlfVxyXG4gICAgICAgICAgICAgICAgICAgICAgPC9UZXh0PlxyXG4gICAgICAgICAgICAgICAgICAgICAgPFRleHRcclxuICAgICAgICAgICAgICAgICAgICAgICAgbXQ9XCJ4c1wiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHN0eWxlPXt7IGNvbG9yOiAnIzZhNjQ1ZCcsIGZvbnRTaXplOiAnMTNweCcgfX1cclxuICAgICAgICAgICAgICAgICAgICAgID5cclxuICAgICAgICAgICAgICAgICAgICAgICAge2Jvb2suYXV0aG9yfVxyXG4gICAgICAgICAgICAgICAgICAgICAgPC9UZXh0PlxyXG4gICAgICAgICAgICAgICAgICAgICAgPFRleHRcclxuICAgICAgICAgICAgICAgICAgICAgICAgbXQ9XCJ4c1wiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHN0eWxlPXt7IGNvbG9yOiAnIzgyN2E3MScsIGZvbnRTaXplOiAnMTJweCcgfX1cclxuICAgICAgICAgICAgICAgICAgICAgID5cclxuICAgICAgICAgICAgICAgICAgICAgICAge2Zvcm1hdERhdGUoYm9vay5wdWJsaXNoZWREYXRlKX1cclxuICAgICAgICAgICAgICAgICAgICAgIDwvVGV4dD5cclxuICAgICAgICAgICAgICAgICAgICA8L0JveD5cclxuICAgICAgICAgICAgICAgICAgICA8QmFkZ2UgdmFyaWFudD17Z2V0U3RhdHVzVmFyaWFudChib29rLnN0YXR1cyl9PlxyXG4gICAgICAgICAgICAgICAgICAgICAge2dldFN0YXR1c0xhYmVsKGJvb2suc3RhdHVzKX1cclxuICAgICAgICAgICAgICAgICAgICA8L0JhZGdlPlxyXG4gICAgICAgICAgICAgICAgICA8L0JveD5cclxuXHJcbiAgICAgICAgICAgICAgICAgIDxUZXh0XHJcbiAgICAgICAgICAgICAgICAgICAgbXQ9XCJtZFwiXHJcbiAgICAgICAgICAgICAgICAgICAgc3R5bGU9e3tcclxuICAgICAgICAgICAgICAgICAgICAgIGNvbG9yOiAnIzcxNjk1ZicsXHJcbiAgICAgICAgICAgICAgICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxyXG4gICAgICAgICAgICAgICAgICAgICAgbGluZUhlaWdodDogMS42LFxyXG4gICAgICAgICAgICAgICAgICAgIH19XHJcbiAgICAgICAgICAgICAgICAgID5cclxuICAgICAgICAgICAgICAgICAgICB7Ym9vay5nZW5yZXMubGVuZ3RoXHJcbiAgICAgICAgICAgICAgICAgICAgICA/IGJvb2suZ2VucmVzLmpvaW4oJyDigKIgJylcclxuICAgICAgICAgICAgICAgICAgICAgIDogJ1NpbiBnZW5lcm8gYXNpZ25hZG8nfVxyXG4gICAgICAgICAgICAgICAgICA8L1RleHQ+XHJcbiAgICAgICAgICAgICAgICA8L0JveD5cclxuICAgICAgICAgICAgICApKX1cclxuXHJcbiAgICAgICAgICAgICAgeyFkYXRhLnJlY2VudEJvb2tzLmxlbmd0aCAmJiAoXHJcbiAgICAgICAgICAgICAgICA8TWVzc2FnZUJveFxyXG4gICAgICAgICAgICAgICAgICB2YXJpYW50PVwiaW5mb1wiXHJcbiAgICAgICAgICAgICAgICAgIG1lc3NhZ2U9XCJObyBoYXkgbGlicm9zIHJlZ2lzdHJhZG9zIHRvZGF2aWEgZW4gZWwgY2F0YWxvZ28uXCJcclxuICAgICAgICAgICAgICAgIC8+XHJcbiAgICAgICAgICAgICAgKX1cclxuICAgICAgICAgICAgPC9Cb3g+XHJcbiAgICAgICAgICA8L0JveD5cclxuICAgICAgICA8L0JveD5cclxuICAgICAgPC9Cb3g+XHJcbiAgICA8L0JveD5cclxuICApO1xyXG59O1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgRGFzaGJvYXJkO1xyXG4iLCJBZG1pbkpTLlVzZXJDb21wb25lbnRzID0ge31cbmltcG9ydCBkYXNoYm9hcmQgZnJvbSAnLi4vc3JjL2FkbWluL2Rhc2hib2FyZCdcbkFkbWluSlMuVXNlckNvbXBvbmVudHMuZGFzaGJvYXJkID0gZGFzaGJvYXJkIl0sIm5hbWVzIjpbImFwaSIsIkFwaUNsaWVudCIsImZvcm1hdE51bWJlciIsInZhbHVlIiwiSW50bCIsIk51bWJlckZvcm1hdCIsImZvcm1hdCIsImZvcm1hdERhdGUiLCJEYXRlVGltZUZvcm1hdCIsImRheSIsIm1vbnRoIiwieWVhciIsIkRhdGUiLCJnZXRTdGF0dXNMYWJlbCIsInN0YXR1cyIsImdldFN0YXR1c1ZhcmlhbnQiLCJEYXNoYm9hcmQiLCJzZW5kTm90aWNlIiwidXNlTm90aWNlIiwiZGF0YSIsInNldERhdGEiLCJ1c2VTdGF0ZSIsImxvYWRpbmciLCJzZXRMb2FkaW5nIiwiaGFzRXJyb3IiLCJzZXRIYXNFcnJvciIsInVzZUVmZmVjdCIsIm1vdW50ZWQiLCJsb2FkRGFzaGJvYXJkIiwicmVzcG9uc2UiLCJnZXREYXNoYm9hcmQiLCJtZXNzYWdlIiwidHlwZSIsIlJlYWN0IiwiY3JlYXRlRWxlbWVudCIsIkJveCIsImZsZXgiLCJqdXN0aWZ5Q29udGVudCIsImFsaWduSXRlbXMiLCJoZWlnaHQiLCJMb2FkZXIiLCJwIiwiTWVzc2FnZUJveCIsInZhcmlhbnQiLCJzdGF0Q2FyZHMiLCJsYWJlbCIsIm1ldHJpY3MiLCJ0b3RhbEJvb2tzIiwiZGV0YWlsIiwiYXZhaWxhYmxlQm9va3MiLCJ0b3RhbEF1dGhvcnMiLCJ0b3RhbEdlbnJlcyIsImF2YWlsYWJpbGl0eVJhdGUiLCJtYXhHZW5yZUNvdW50IiwicG9wdWxhckdlbnJlcyIsImJvb2tzQ291bnQiLCJtaW5IZWlnaHQiLCJzdHlsZSIsImJhY2tncm91bmQiLCJtYXhXaWR0aCIsIm14IiwiZGlzcGxheSIsImdhcCIsImJvcmRlciIsImJvcmRlclJhZGl1cyIsImJveFNoYWRvdyIsImZsZXhXcmFwIiwiQmFkZ2UiLCJvdXRsaW5lIiwibGV0dGVyU3BhY2luZyIsInRleHRUcmFuc2Zvcm0iLCJIMiIsIm10IiwibWIiLCJjb2xvciIsImZvbnRXZWlnaHQiLCJUZXh0IiwibGluZUhlaWdodCIsImZvbnRTaXplIiwidGV4dEFsaWduIiwibWluV2lkdGgiLCJJbGx1c3RyYXRpb24iLCJ3aWR0aCIsImdlbmVyYXRlZEF0IiwiZ3JpZFRlbXBsYXRlQ29sdW1ucyIsIm1hcCIsImNhcmQiLCJrZXkiLCJiYWNrZHJvcEZpbHRlciIsIm1hcmdpbkJvdHRvbSIsIm15IiwiSDUiLCJnZW5yZSIsIm5hbWUiLCJvdmVyZmxvdyIsImxlbmd0aCIsInJlY2VudEJvb2tzIiwiYm9vayIsImlkIiwidGl0bGUiLCJhdXRob3IiLCJwdWJsaXNoZWREYXRlIiwiZ2VucmVzIiwiam9pbiIsIkFkbWluSlMiLCJVc2VyQ29tcG9uZW50cyIsImRhc2hib2FyZCJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztFQW9DQSxNQUFNQSxHQUFHLEdBQUcsSUFBSUMsaUJBQVMsRUFBRTtFQUUzQixNQUFNQyxZQUFZLEdBQUlDLEtBQWEsSUFDakMsSUFBSUMsSUFBSSxDQUFDQyxZQUFZLENBQUMsT0FBTyxDQUFDLENBQUNDLE1BQU0sQ0FBQ0gsS0FBSyxDQUFDO0VBRTlDLE1BQU1JLFVBQVUsR0FBSUosS0FBYSxJQUMvQixJQUFJQyxJQUFJLENBQUNJLGNBQWMsQ0FBQyxPQUFPLEVBQUU7RUFDL0JDLEVBQUFBLEdBQUcsRUFBRSxTQUFTO0VBQ2RDLEVBQUFBLEtBQUssRUFBRSxPQUFPO0VBQ2RDLEVBQUFBLElBQUksRUFBRTtFQUNSLENBQUMsQ0FBQyxDQUFDTCxNQUFNLENBQUMsSUFBSU0sSUFBSSxDQUFDVCxLQUFLLENBQUMsQ0FBQztFQUU1QixNQUFNVSxjQUFjLEdBQUlDLE1BQWMsSUFBSztJQUN6QyxJQUFJQSxNQUFNLEtBQUssV0FBVyxFQUFFO0VBQzFCLElBQUEsT0FBTyxZQUFZO0VBQ3JCLEVBQUE7RUFFQSxFQUFBLE9BQU8sVUFBVTtFQUNuQixDQUFDO0VBRUQsTUFBTUMsZ0JBQWdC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
