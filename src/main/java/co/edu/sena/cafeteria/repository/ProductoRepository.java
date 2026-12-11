package co.edu.sena.cafeteria.repository;

import co.edu.sena.cafeteria.model.Producto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Proporciona operaciones CRUD sobre la tabla productos.
 */
@Repository
public interface ProductoRepository extends JpaRepository<Producto, Long> {
}
