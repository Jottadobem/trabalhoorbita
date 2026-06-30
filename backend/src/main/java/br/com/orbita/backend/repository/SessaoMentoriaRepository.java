package br.com.orbita.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import br.com.orbita.backend.model.SessaoMentoria;

public interface SessaoMentoriaRepository extends JpaRepository<SessaoMentoria, Long> {
}
