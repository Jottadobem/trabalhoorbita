package br.com.orbita.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import br.com.orbita.backend.model.Materia;

public interface MateriaRepository extends JpaRepository<Materia, Long> {
}
