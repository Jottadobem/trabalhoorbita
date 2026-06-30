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

import br.com.orbita.backend.model.Materia;
import br.com.orbita.backend.repository.MateriaRepository;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/materias")
public class MateriaController {
    private final MateriaRepository repository;

    public MateriaController(MateriaRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Materia> listar() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Materia> buscar(@PathVariable Long id) {
        return repository.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Materia> criar(@Valid @RequestBody Materia materia) {
        Materia salva = repository.save(materia);
        return ResponseEntity.created(URI.create("/api/materias/" + salva.getId())).body(salva);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Materia> atualizar(@PathVariable Long id, @Valid @RequestBody Materia materia) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        materia.setId(id);
        return ResponseEntity.ok(repository.save(materia));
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
