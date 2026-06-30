package br.com.orbita.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import br.com.orbita.backend.model.Aluno;

public interface AlunoRepository extends JpaRepository<Aluno, Long> {
}
