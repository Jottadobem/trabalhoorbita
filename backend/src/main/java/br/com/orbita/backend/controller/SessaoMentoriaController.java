package br.com.orbita.backend.controller;

import java.net.URI;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.orbita.backend.model.SessaoMentoria;
import br.com.orbita.backend.model.StatusSessao;
import br.com.orbita.backend.repository.SessaoMentoriaRepository;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/sessoes")
public class SessaoMentoriaController {
    private final SessaoMentoriaRepository repository;

    public SessaoMentoriaController(SessaoMentoriaRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<SessaoMentoria> listar() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<SessaoMentoria> buscar(@PathVariable Long id) {
        return repository.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<SessaoMentoria> criar(@Valid @RequestBody SessaoMentoria sessao) {
        SessaoMentoria salva = repository.save(sessao);
        return ResponseEntity.created(URI.create("/api/sessoes/" + salva.getId())).body(salva);
    }

    @PutMapping("/{id}")
    public ResponseEntity<SessaoMentoria> atualizar(@PathVariable Long id, @Valid @RequestBody SessaoMentoria sessao) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        sessao.setId(id);
        return ResponseEntity.ok(repository.save(sessao));
    }

    @PostMapping("/{id}/check-in")
    public ResponseEntity<SessaoMentoria> checkIn(@PathVariable Long id) {
        return repository.findById(id).map(sessao -> {
            sessao.setCheckIn(LocalDateTime.now());
            sessao.setStatus(StatusSessao.EM_ANDAMENTO);
            return ResponseEntity.ok(repository.save(sessao));
        }).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/{id}/check-out")
    public ResponseEntity<SessaoMentoria> checkOut(@PathVariable Long id) {
        return repository.findById(id).map(sessao -> {
            sessao.setCheckOut(LocalDateTime.now());
            sessao.setStatus(StatusSessao.CONCLUIDA);
            return ResponseEntity.ok(repository.save(sessao));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> remover(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
