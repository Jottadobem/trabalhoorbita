package br.com.orbita.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import br.com.orbita.backend.model.Proficiencia;

public interface ProficienciaRepository extends JpaRepository<Proficiencia, Long> {
}
