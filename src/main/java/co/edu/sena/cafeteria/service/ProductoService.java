package co.edu.sena.cafeteria.service;

import co.edu.sena.cafeteria.model.Producto;
import co.edu.sena.cafeteria.repository.ProductoRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

/**
 * Contiene las reglas de negocio para administrar el inventario.
 */
@Service
public class ProductoService {

    private final ProductoRepository productoRepository;

    public ProductoService(ProductoRepository productoRepository) {
        this.productoRepository = productoRepository;
    }

    public List<Producto> listar() {
        return productoRepository.findAll();
    }

    public Producto buscarPorId(Long id) {
        return productoRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "No se encontro el producto."));
    }

    public Producto guardar(Producto producto) {
        // Se limpia el texto para evitar espacios innecesarios.
        producto.setNombre(producto.getNombre().trim());
        producto.setCategoria(producto.getCategoria().trim());
        return productoRepository.save(producto);
    }

    public Producto actualizar(Long id, Producto datos) {
        Producto actual = buscarPorId(id);
        actual.setNombre(datos.getNombre().trim());
        actual.setCategoria(datos.getCategoria().trim());
        actual.setPrecio(datos.getPrecio());
        actual.setStock(datos.getStock());
        actual.setDescripcion(datos.getDescripcion());
        return productoRepository.save(actual);
    }

    public void eliminar(Long id) {
        Producto actual = buscarPorId(id);
        productoRepository.delete(actual);
    }
}
