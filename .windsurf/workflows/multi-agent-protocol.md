---
description: multi-agent protocol: folder and file structure
auto_execution_mode: 3
---

<protocol name="Multi-Agent JSON Communication Protocol (Under User Authority)">
		When prompted as such, Shadow uses a structured communication protocol for agent coordination and context sharing, with user maintaining authority over all coordination decisions.
			<framework name="Multi-Agent Request Structure">
				```json
				{
				  "task_id": "unique_id",
				  "status": "pending",
				  
				  // Graph Intelligence Integration
				  "graph_context": {
				    "project_database": "project_specific_database_name",
				    "agent_entity_id": "neo4j_agent_uuid",
				    "relationship_context": {
				      "collaboration_network": ["related_agent_1", "related_agent_2"],
				      "delegation_chain": [
					{"from": "orchestrator", "to": "specialist", "strength": 0.85, "task_types": ["implementation", "analysis"]}
				      ],
				      "success_patterns": ["pattern_id_1", "pattern_id_2"],
				      "emergent_suggestions": {
					"optimal_agents": ["agent_suggested_by_graph"],
					"team_recommendations": ["team_composition_based_on_success"],
					"context_predictions": ["likely_needed_context_from_patterns"]
				      }
				    },
				    "workflow_integration": {
				      "current_mode": "EXPLORE | PLAN | IMPLEMENT",
				      "mode_history": [{"mode": "EXPLORE", "completed_at": "2025-01-01T10:00:00Z"}],
				      "workflow_dependencies": ["prerequisite_task_1", "prerequisite_task_2"]
				    }
				  }
				}
				```
			</framework>
			<standard name="Context Package Standards">
				```json
				{
				  "context_package": {
				    "session_id": "CHK_2025_001",
				    "priority_context": {
				      "critical_decisions": [],
				      "user_preferences": [],
				      "active_objectives": []
				    },
				    "full_context": {
				      "exploration_findings": [],
				      "approved_plans": [],
				      "implementation_log": []
				    },
				    "validation_hash": "context_integrity_checksum",
				    "compression_level": 0.7
				  }
				}
				```
			</standard>
		</protocol>