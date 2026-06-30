package br.com.orbita.backend.controller;

import java.net.URI;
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

import br.com.orbita.backend.model.Proficiencia;
import br.com.orbita.backend.repository.ProficienciaRepository;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/proficiencias")
public class ProficienciaController {
    private final ProficienciaRepository repository;

    public ProficienciaController(ProficienciaRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Proficiencia> listar() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Proficiencia> buscar(@PathVariable Long id) {
        return repository.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Proficiencia> criar(@Valid @RequestBody Proficiencia proficiencia) {
        Proficiencia salva = repository.save(proficiencia);
        return ResponseEntity.created(URI.create("/api/proficiencias/" + salva.getId())).body(salva);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Proficiencia> atualizar(@PathVariable Long id, @Valid @RequestBody Proficiencia proficiencia) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        proficiencia.setId(id);
        return ResponseEntity.ok(repository.save(proficiencia));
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
